import {make} from "./products";
const map:Record<string,string[]>={
laptop:[
"Laptop Stand|Targus|1299|1499","Cooling Pad|Deepcool|999|1299","Laptop Bag|Lenovo|1499|1999","Laptop Sleeve|Zinq|699|999","Wireless Keyboard|Logitech|1499|1999","Laptop Charger|HP|1899|2499"
],
mobile:[
"Phone Case|Spigen|399|699","Tempered Glass|Belkin|249|499","USB-C Charger|Samsung|899|1199","USB-C Cable|Anker|299|499","Power Bank|Mi|1499|1999","Mobile Holder|Portronics|349|499"
],
tablet:[
"Tablet Cover|Apple|899|1299","Tempered Glass|Samsung|499|799","Active Stylus|Lenovo|1999|2499","Tablet Stand|Portronics|799|999","Bluetooth Keyboard|Logitech|2999|3499","Type-C Charger|Xiaomi|1499|1999"
],
headphones:[
"Replacement Ear Pads|Sony|599|799","Carry Case|JBL|749|999","Balanced Audio Cable|Sennheiser|299|499","USB-C Adapter|Apple|599|799","Headphone Stand|Zebronics|899|1199","Audio Splitter|boAt|349|499"
],
"home-theatre-speaker":[
"Speaker Stand|Sony|2499|2999","Speaker Cable|JBL|499|699","HDMI 2.1 Cable|AmazonBasics|399|599","Wall Mount|Bose|899|1299","Remote Control|LG|599|799","Optical Audio Cable|Philips|349|499"
],
"smart-watch":[
"Sports Strap|Apple|499|799","Screen Protector|Samsung|299|499","Magnetic Charging Cable|Noise|449|699","Charging Dock|Amazfit|999|1299","Leather Strap|boAt|599|899","Universal Watch Strap|Fire-Boltt|399|599"
],
camera:[
"Camera Tripod|Manfrotto|1799|2499","Camera Bag|DJI|1999|2499","Memory Card 128GB|SanDisk|899|1299","Camera Battery|Canon|2199|2999","Lens Cleaning Kit|Nikon|449|699","Camera Strap|Sony|599|899"
],
pendrive:[
"USB 3.0 Hub|Anker|899|1199","OTG Adapter|Samsung|199|399","USB Extension Cable|HP|249|499","Protective Storage Case|SanDisk|349|599","Card Reader|Kingston|499|799","Type-C Multi Adapter|Transcend|699|999"
],
computer:[
"Mechanical Keyboard|Logitech|5999|6999","Gaming Mouse|Logitech|3499|3999","27-inch Monitor|LG|22999|24999","1080p Webcam|Logitech|2299|2999","Computer Speakers|Creative|2499|2999","Line-Interactive UPS|APC|4999|5999","HDMI Cable|Dell|399|699","Computer Cabinet|Ant Esports|3499|4499"
]};
const photo=(name:string)=>{
 const exact:Record<string,string>={
  "Laptop Stand":"/laptop%20stand.jpg",
  "Cooling Pad":"/Cooling%20pad.jpg",
  "Laptop Bag":"/Laptop%20bag.avif",
  "Laptop Sleeve":"/Laptop%20Sleeve.avif",
  "Wireless Keyboard":"/Wireless%20keyboard.jpg",
  "Laptop Charger":"/laptop%20charger.jpg",
  "Phone Case":"/phone%20case.jpg",
  "Tempered Glass":"/tempered%20glass.jpg",
  "USB-C Charger":"/USB-C%20Charger.jpg",
  "USB-C Cable":"",
  "Power Bank":"/Power%20Bank.jpg",
  "Mobile Holder":"/mobile%20holder.jpg",
  "OTG Adapter":"/OTG%20Adapter.jpg",
  "Card Reader":"/Card%20Reader.jpg",
  "27-inch Monitor":"/27%20inch%20monitor.webp",
  "Mechanical Keyboard":"/mechanical%20keyboard.jpg",
  "Gaming Mouse":"/gaming%20mouse.avif",
  "1080p Webcam":"/1080p%20webcam.jpg",
  "Computer Speakers":"/computer%20speakers.jpg",
  "Line-Interactive UPS":"/line-interactive%20ups.jpg",
  "HDMI Cable":"/hdmi%20cable.jpg",
  "Computer Cabinet":"/computer%20cabinet.jpg",
 };
 return exact[name]??"";
};
export const accessories=Object.entries(map).flatMap(([category,items])=>items.map((row,i)=>{
const [name,brand,p,o]=row.split("|");
const specs=`${name};Compatible with selected ${category.replace(/-/g," ")} models;Accessory warranty may vary`;
return make(`${name}|${brand}|${p}|${o}|${specs}`,category,i,true,photo(name));
}).filter(p=>!!p.image));
