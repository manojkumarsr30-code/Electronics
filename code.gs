
const CONFIG = {
  TOKEN_PROPERTY: 'GOOGLE_APPS_SCRIPT_TOKEN',
  NOTIFICATION_EMAIL: 'your-email@gmail.com'
};

// GET: Check Apps Script status
function doGet() {
  return jsonResponse({
    success: true,
    message: 'Voltkart Apps Script is running'
  });
}

// POST: Handle Order and Contact submissions
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error('Missing request body');
    }

    const body = JSON.parse(e.postData.contents);

    const configuredToken = PropertiesService
      .getScriptProperties()
      .getProperty(CONFIG.TOKEN_PROPERTY);

    if (!configuredToken) {
      throw new Error('Apps Script token is not configured');
    }

    if (!body.token || body.token !== configuredToken) {
      throw new Error('Invalid token');
    }

    if (body.type === 'order') {
      return handleOrder(body);
    }

    if (body.type === 'contact') {
      return handleContact(body);
    }

    throw new Error('Invalid submission type');

  } catch (error) {
    console.error(error);

    return jsonResponse({
      success: false,
      error: error.message
    });
  }
}

// ORDER NOTIFICATION
function handleOrder(body) {
  validateFields(body, [
    'orderId',
    'customerName',
    'phone',
    'email',
    'deliveryAddress',
    'products',
    'subtotal',
    'deliveryCharge',
    'totalAmount'
  ]);

  if (!Array.isArray(body.products) || body.products.length === 0) {
    throw new Error('Order must contain products');
  }

  const products = body.products.map(function(product, index) {
    return [
      (index + 1) + '. ' + (product.name || 'N/A'),
      'Quantity: ' + (product.quantity || 0),
      'Price: ₹' + (product.price || 0),
      'Variant: ' + (product.variantName || 'N/A')
    ].join('\n');
  }).join('\n\n');

  const message = [
    'NEW VOLTKART ORDER',
    '====================',
    '',
    'Order ID: ' + body.orderId,
    'Customer: ' + body.customerName,
    'Phone: ' + body.phone,
    'Email: ' + body.email,
    '',
    'DELIVERY ADDRESS',
    body.deliveryAddress,
    body.address || '',
    body.city || '',
    body.state || '',
    body.pin || body.pincode || '',
    '',
    'ORDERED PRODUCTS',
    products,
    '',
    'Subtotal: ₹' + body.subtotal,
    'Delivery Charge: ₹' + body.deliveryCharge,
    'Total Amount: ₹' + body.totalAmount,
    '',
    'Received: ' + new Date().toLocaleString('en-IN')
  ].join('\n');

  MailApp.sendEmail({
    to: CONFIG.NOTIFICATION_EMAIL,
    subject: 'New Voltkart Order - ' + body.orderId,
    body: message,
    name: 'Voltkart Orders'
  });

  return jsonResponse({
    success: true,
    orderId: body.orderId,
    message: 'Order notification sent successfully'
  });
}

// CONTACT NOTIFICATION
function handleContact(body) {
  validateFields(body, [
    'name',
    'email',
    'phone',
    'subject',
    'message'
  ]);

  const message = [
    'NEW VOLTKART CONTACT MESSAGE',
    '============================',
    '',
    'Submission ID: ' + (body.submissionId || 'N/A'),
    'Name: ' + body.name,
    'Email: ' + body.email,
    'Phone: ' + body.phone,
    'Subject: ' + body.subject,
    '',
    'MESSAGE',
    body.message,
    '',
    'Received: ' + new Date().toLocaleString('en-IN')
  ].join('\n');

  MailApp.sendEmail({
    to: CONFIG.NOTIFICATION_EMAIL,
    subject: 'Voltkart Contact - ' + body.subject,
    body: message,
    name: 'Voltkart Contact'
  });

  return jsonResponse({
    success: true,
    message: 'Contact notification sent successfully'
  });
}

// VALIDATION
function validateFields(body, fields) {
  const missing = fields.filter(function(field) {
    return body[field] === undefined ||
      body[field] === null ||
      body[field] === '';
  });

  if (missing.length > 0) {
    throw new Error('Missing fields: ' + missing.join(', '));
  }
}

// JSON RESPONSE
function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
