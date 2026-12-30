import type {Product} from "@/types";
import {categories} from "./categories";
export const slugify=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
// name|brand|price|original|spec;spec
const rows:Record<string,string[]>={
laptop:["MacBook Air 13-inch M3|Apple|99900|114900|Apple M3;16 GB;256 GB SSD;Integrated GPU","Galaxy Book4 Pro|Samsung|131990|149990|Intel Core Ultra 7;16 GB;512 GB SSD;Intel Arc","Pavilion Aero|HP|62990|76990|AMD Ryzen 7;16 GB;512 GB SSD;AMD Radeon","Vivobook 16|ASUS|46990|59990|Intel Core 5;16 GB;512 GB SSD;Intel Graphics","Aspire 5|Acer|42990|54990|AMD Ryzen 5;16 GB;512 GB SSD;AMD Radeon","IdeaPad Slim 5|Lenovo|52990|64990|AMD Ryzen 7;16 GB;512 GB SSD;AMD Radeon"],
mobile:["iPhone 15|Apple|79900|79900|A16 Bionic;6 GB;128 GB;6.1 inch","Galaxy S24|Samsung|74999|79999|Snapdragon 8 Gen 3;8 GB;256 GB;6.2 inch","V30 Pro|Vivo|39999|44999|MediaTek Dimensity 8200;8 GB;256 GB;6.78 inch","iQOO 12|iQOO|52999|59999|Snapdragon 8 Gen 3;12 GB;256 GB;6.78 inch","Redmi Note 13 Pro|Redmi|24999|29999|Snapdragon 7s Gen 2;8 GB;256 GB;6.67 inch","Realme 12 Pro|Realme|25999|29999|Snapdragon 6 Gen 1;8 GB;128 GB;6.7 inch"],
tablet:["iPad 10th Generation|Apple|44900|49900|A14 Bionic;4 GB;64 GB;10.9 inch","Galaxy Tab S9|Samsung|69999|79999|Snapdragon 8 Gen 2;8 GB;128 GB;11 inch","Lenovo Tab P12|Lenovo|32999|36999|MediaTek Dimensity 7050;8 GB;128 GB;12.7 inch","Xiaomi Pad 6|Xiaomi|26999|29999|Snapdragon 870;8 GB;256 GB;11 inch","OnePlus Pad|OnePlus|37999|39999|MediaTek Dimensity 9000;8 GB;128 GB;11.61 inch","Redmi Pad SE|Redmi|14999|17999|Snapdragon 680;6 GB;128 GB;11 inch"],
headphones:["WH-1000XM5|Sony|29990|34990|Over-ear;Bluetooth 5.2;30 h;Noise cancellation","Live 660NC|JBL|7999|9999|Over-ear;Bluetooth 5.0;50 h;Noise cancellation","Rockerz 550|boAt|1799|2999|Over-ear;Bluetooth 5.0;20 h;Noise cancellation","QuietComfort Ultra|Bose|34900|39900|Over-ear;Bluetooth 5.3;24 h;Noise cancellation","Momentum 4 Wireless|Sennheiser|24990|29990|Over-ear;Bluetooth 5.2;60 h;Noise cancellation","AirPods Max|Apple|54900|59900|Over-ear;Bluetooth;20 h;Adaptive noise cancellation","Galaxy Buds2 Pro|Samsung|12999|16999|In-ear;Bluetooth 5.3;18 h;Noise cancellation","Buds Air 5 Pro|Realme|4999|6999|In-ear;Bluetooth 5.3;40 h;Noise cancellation"],
"home-theatre-speaker":["HT-S40R|Sony|24990|29990|600 W;5.1;HDMI ARC;Dolby Digital","Bar 300|JBL|24999|29999|450 W;5.0;HDMI eARC;Dolby Atmos","Aavante Bar 3900|boAt|9999|14999|390 W;5.1;Bluetooth;Dolby Audio","HW-B550|Samsung|24990|29990|410 W;2.1;HDMI ARC;Dolby Digital","S75Q|LG|29990|34990|380 W;3.1.1;HDMI eARC;Dolby Atmos","Smart Ultra Soundbar|Bose|89900|99900|Wireless soundbar;5.1;Wi-Fi;Dolby Atmos","TAB6205|Philips|24990|29990|200 W;2.1;HDMI ARC;Dolby Audio","Juke Bar 9900|Zebronics|12999|17999|725 W;5.2.4;HDMI eARC;Dolby Atmos"],
"smart-watch":["Apple Watch Series 9|Apple|41900|44900|Always-On Retina;18 h;ECG and SpO2;GPS","Galaxy Watch6|Samsung|29999|34999|Super AMOLED;40 h;BioActive sensor;LTE","ColorFit Pro 5|Noise|4499|5999|1.96 inch AMOLED;7 day;Heart rate;Bluetooth","Wave Pro 47|boAt|3499|4999|1.96 inch AMOLED;7 day;Heart rate;Bluetooth","GTS 4|Amazfit|12999|14999|AMOLED;14 day;Health sensors;GPS","Vivoactive 5|Garmin|32990|36990|AMOLED;11 day;Health sensors;GPS","Emerald|Fire-Boltt|4999|6999|AMOLED;7 day;Heart rate;Bluetooth","Watch S2|Realme|5999|7999|AMOLED;12 day;Heart rate;Bluetooth"],
camera:["EOS R50|Canon|60995|69995|24.2 MP APS-C;4K video;RF-S 18-45 mm","Z fc|Nikon|66995|74995|20.9 MP APS-C;4K video;Z DX 16-50 mm","Alpha 6400|Sony|74990|84990|24.2 MP APS-C;4K video;E 16-50 mm","X-T30 II|Fujifilm|86999|94999|26.1 MP APS-C;4K video;XF 18-55 mm","Lumix G100|Panasonic|54990|59990|20.3 MP MFT;4K video;12-32 mm","HERO12 Black|GoPro|44990|49990|27 MP action;5.3K video;Wide lens","Osmo Action 4|DJI|28900|32900|1/1.3 inch;4K video;Wide lens"],
pendrive:["Ultra Flair USB 3.0|SanDisk|599|799|64 GB;USB 3.0;150 MB/s read","DataTraveler Exodia|Kingston|699|899|64 GB;USB 3.2;100 MB/s read","X765W|HP|499|699|64 GB;USB 3.1;100 MB/s read","MUF-128BE4|Samsung|1299|1499|128 GB;USB 3.1;400 MB/s read","JetFlash 790|Transcend|599|799|64 GB;USB 3.1;110 MB/s read","AMMO 64 GB|Strontium|499|699|64 GB;USB 3.0;100 MB/s read","JumpDrive M45|Lexar|899|1199|128 GB;USB 3.1;150 MB/s read"],
computer:["Inspiron 24 All-in-One|Dell|60990|69990|Core i5;8 GB;512 GB SSD;24 inch","Pavilion Desktop TP01|HP|57990|67990|Ryzen 5;16 GB;512 GB SSD;AMD graphics","IdeaCentre AIO 3|Lenovo|54990|64990|Ryzen 5;8 GB;512 GB SSD;AMD graphics","ExpertCenter AIO|ASUS|64990|74990|Core i5;16 GB;512 GB SSD;Intel graphics","Veriton Z2|Acer|72990|82990|Core i7;16 GB;512 GB SSD;Intel graphics","Cubi N|MSI|39990|47990|Core i3;8 GB;256 GB SSD;Intel graphics","UltraFine 27UP850|LG|54990|64990|27 inch;16 GB;512 GB SSD;IPS","ViewFinity S9|Samsung|99999|114999|27 inch;16 GB;1 TB SSD;5K"]};
const brandOverrides:Record<string,string[]>={
 mobile:["Apple","Samsung","Vivo","iQOO","Redmi","Realme"],
 tablet:["Apple","Samsung","Lenovo","Xiaomi","OnePlus","Redmi"],
 headphones:["Sony","JBL","boAt","Bose","Sennheiser","Apple","Samsung","Realme"],
 "home-theatre-speaker":["Sony","JBL","boAt","Samsung","LG","Bose","Philips","Zebronics"],
 "smart-watch":["Apple","Samsung","Noise","boAt","Amazfit","Garmin","Fire-Boltt","Realme"],
 camera:["Canon","Nikon","Sony","Fujifilm","Panasonic","GoPro","DJI"],
 pendrive:["SanDisk","Kingston","HP","Samsung","Transcend","Strontium","Lexar"],
 computer:["Dell","HP","Lenovo","ASUS","Acer","MSI","LG","Samsung"],
};
const categoryImages:Record<string,string[]>={
 laptop:["","/Galaxy%20Book%204%20Pro.webp","/pavilion%20aero.jpg","/vivobook%2016.jpg","/aspire%205.jpg","/ideapad%20slim%205.jpg"],
 mobile:["/iphone%2015.webp","/Galaxy%20S24.webp","/V30%20Pro.jpg","/iqoo%2012.webp","","",""],
 tablet:["","","","","",""],
 headphones:["/WH-1000XM5.jpg","/Live%20660NC.jpg","/Rockerz%20550.webp","","","/Airpods%20Max.jpg","/galaxy%20buds2%20pro.jpg",""],
 "home-theatre-speaker":["","","","","","","",""],
 "smart-watch":["/apple%20watch%20series%209.jpg","","","","","","",""],
 camera:["/eos%20r50.jpg","/z%20fc.jpg","/alpha%206400.avif","", "/lumix%20g%20100.jpg","",""],
 pendrive:["/ultra%20flair%20usb%203.0.avif","/datatraveler%20exodia.jpg","/X765W.jpg","/muf-128be4.jpg","","",""],
 computer:["/Insipron%2024%20All-in-One.jpg","/pavillion%20destop%20tp01.webp","/ideacentre%20aio%203.jpg","","","","","/viewfinity%20s9.jpg"],
};
export const make=(row:string,category:string,i:number,accessory=false,image?:string):Product=>{
const [name,rowBrand,p,o,s]=row.split("|");const brand=accessory?rowBrand:(brandOverrides[category]?.[i]??rowBrand);const price=+p,originalPrice=+o,slug=slugify(accessory?`${category}-${name}`:name);
const id=slug;
const categoryName=categories.find(c=>c.slug===category)?.name??category;
const modelNumber=`${category.toUpperCase().slice(0,3)}-${String(i+1).padStart(3,"0")}`;
const discount=Math.round((1-price/originalPrice)*100);
const mainImage=image||(accessory?"":categoryImages[category]?.[i])||"";
const baseSpecs=Object.fromEntries(s.split(";").map((v,n)=>[["Configuration","Feature","Third feature"][n],v]));
const categorySpecs:Record<string,string[]>={
 laptop:["Processor","RAM","Storage","Graphics","Display","Battery","Operating System"],
 mobile:["Processor","RAM","Storage","Display","Camera","Battery","Operating System"],
 tablet:["Processor","RAM","Storage","Display","Battery","Connectivity"],
 headphones:["Type","Connectivity","Battery Life","Noise Cancellation","Microphone"],
 "home-theatre-speaker":["Output Power","Channels","Connectivity","Audio Features"],
 "smart-watch":["Display","Battery","Sensors","Connectivity","Water Resistance"],
 camera:["Sensor","Resolution","Lens","Video Recording","Connectivity"],
 pendrive:["Storage Capacity","USB Type","Read Speed","Write Speed"],
 computer:["Processor","RAM","Storage","Graphics","Motherboard","Operating System"],
};
const values=s.split(";");
const specs=Object.fromEntries((categorySpecs[category]??["Configuration","Feature","Third feature"]).map((k,n)=>[k,values[n]??"Information unavailable"]));
const stock=(price+i)%11===0?0:12+(i*3);
const variants=[
 {id:`${id}-base`,name:"Standard",price,originalPrice,stock,available:stock>0,image:mainImage,specs},
 {id:`${id}-alt`,name:"Alternate configuration",price:Math.round((price*1.12)/10)*10,originalPrice:Math.round((originalPrice*1.12)/10)*10,stock:i===1?0:6,available:i!==1,image:mainImage,specs:{...specs,"Configuration":"Alternate configuration"}},
];
return {id,slug,name,brand,modelNumber,category,subcategory:categoryName,price,originalPrice,discount,
image:mainImage,gallery:mainImage?[mainImage]:[],accessory,
description:`${brand} ${name} ${accessory?"accessory":"product"} with the configuration listed below.`,
specs,variants,warranty:"Warranty information unavailable",rating:+(3.8+((price+i)%12)/10).toFixed(1),reviews:40+(price%900),
available:stock>0,featured:i===0,isNew:i===1,bestSeller:i===2||(!accessory&&i===0),
compatibleModels:accessory?[name]:[]}};
export const mainProducts=Object.entries(rows)
 .flatMap(([c,r])=>r.map((x,i)=>make(x,c,i,false,categoryImages[c]?.[i])))
 .filter(p=>!!p.image);
