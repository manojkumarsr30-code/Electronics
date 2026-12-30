import {NextResponse} from "next/server";

export async function POST(request:Request){
 try{
  const body=await request.json();
  const required=["name","email","phone","subject","message"];
  const missing=required.filter((key)=>typeof body[key]!=="string"||!body[key].trim());
  if(missing.length)return NextResponse.json({success:false,error:"Missing required contact details: "+missing.join(", ")},{status:400});
  const url=process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const token=process.env.GOOGLE_APPS_SCRIPT_TOKEN?.trim();
  if(!url||!token)return NextResponse.json({success:false,error:"Google Sheets integration is not configured"},{status:500});
  let response:Response;
  try{
   response=await fetch(url,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({type:"contact",token,submissionId:body.submissionId||"",name:body.name.trim(),email:body.email.trim(),phone:body.phone.trim(),subject:body.subject.trim(),message:body.message.trim()}),redirect:"follow",signal:AbortSignal.timeout(15000)});
  }catch(error){
   console.error("Google Apps Script contact connection error:",error);
   return NextResponse.json({success:false,error:"Google Sheets is unavailable or timed out. Please try again."},{status:502});
  }
  const text=await response.text();let data:any=null;try{data=JSON.parse(text)}catch{}
  if(!response.ok||response.status===403||response.status===401)return NextResponse.json({success:false,error:"Google Apps Script rejected the request. Redeploy the Web App with access set to Anyone."},{status:502});
  if(!data?.success)return NextResponse.json({success:false,error:data?.error||"Google Sheets could not save the message"},{status:502});
  return NextResponse.json({success:true,message:"Message sent successfully"});
 }catch(error){
  console.error("Contact API error:",error);
  return NextResponse.json({success:false,error:"Unable to send the message. Please try again."},{status:500});
 }
}
