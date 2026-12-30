const u=(id:string)=>`https://images.unsplash.com/photo-${id}?w=800&h=800&fit=crop`;
export const categories=[
["laptop","Laptop","Thin, fast machines for work and study.","1496181133206-80ce9b88a853"],
["mobile","Mobile","5G phones with sharp cameras.","1511707171634-5f897ff02aa9"],
["tablet","Tablet","Big screens that travel light.","1544244015-0df4b3ffc6b0"],
["headphones","Headphones","Over-ear and wireless audio.","1505740420928-5e560c06d30e"],
["home-theatre-speaker","Home Theatre & Speaker","Room-filling sound.","1545454675-3531b543be5d"],
["smart-watch","Smart Watch","Health and notifications on your wrist.","1523275335684-37898b6baf30"],
["camera","Camera","Cameras for stills and video.","1516035069371-29a1b244cc32"],
["pendrive","Pendrive","Pocket storage and fast transfers.","/ultra%20flair%20usb%203.0.avif"],
["computer","Computer","Desktops and all-in-ones.","1587831990711-23ca6441447b"],
].map(([slug,name,description,img])=>({slug,name,description,image:img?.startsWith("/")?img:img?u(img):""}));
export const navCategories=[...categories.map(c=>({name:c.name,href:`/category/${c.slug}`})),{name:"Accessories",href:"/accessories"}];

const logo=(domain:string)=>`/images/brands/${domain.split(".")[0].replace("mi","xiaomi").replace("boat-lifestyle","boat").replace("gonoise","noise").replace("fireboltt","fire-boltt")}.svg`;
export const categoryBrands:Record<string,{name:string;logo:string}[]>={
 laptop:[
  {name:"Apple",logo:logo("apple.com")},{name:"Samsung",logo:logo("samsung.com")},{name:"HP",logo:logo("hp.com")},
  {name:"ASUS",logo:logo("asus.com")},{name:"Acer",logo:logo("acer.com")},{name:"Lenovo",logo:logo("lenovo.com")},
 ],
 mobile:[
  {name:"Apple",logo:logo("apple.com")},{name:"Samsung",logo:logo("samsung.com")},{name:"Vivo",logo:logo("vivo.com")},
  {name:"iQOO",logo:logo("iqoo.com")},{name:"Redmi",logo:"/images/brands/redmi.svg"},{name:"Realme",logo:logo("realme.com")},
 ],
 tablet:[
  {name:"Apple",logo:logo("apple.com")},{name:"Samsung",logo:logo("samsung.com")},{name:"Lenovo",logo:logo("lenovo.com")},
  {name:"Xiaomi",logo:logo("mi.com")},{name:"OnePlus",logo:logo("oneplus.com")},{name:"Redmi",logo:"/images/brands/redmi.svg"},
 ],
 headphones:[
  {name:"Sony",logo:logo("sony.com")},{name:"JBL",logo:logo("jbl.com")},{name:"boAt",logo:logo("boat-lifestyle.com")},
  {name:"Bose",logo:logo("bose.com")},{name:"Sennheiser",logo:logo("sennheiser.com")},{name:"Apple",logo:logo("apple.com")},{name:"Samsung",logo:logo("samsung.com")},{name:"Realme",logo:logo("realme.com")},
 ],
 "home-theatre-speaker":[
  {name:"Sony",logo:logo("sony.com")},{name:"JBL",logo:logo("jbl.com")},{name:"boAt",logo:logo("boat-lifestyle.com")},
  {name:"Samsung",logo:logo("samsung.com")},{name:"LG",logo:logo("lg.com")},{name:"Bose",logo:logo("bose.com")},
  {name:"Philips",logo:logo("philips.com")},{name:"Zebronics",logo:logo("zebronics.com")},
 ],
 "smart-watch":[
  {name:"Apple",logo:logo("apple.com")},{name:"Samsung",logo:logo("samsung.com")},{name:"Noise",logo:logo("gonoise.com")},
  {name:"boAt",logo:logo("boat-lifestyle.com")},{name:"Amazfit",logo:logo("amazfit.com")},{name:"Garmin",logo:logo("garmin.com")},
  {name:"Fire-Boltt",logo:logo("fireboltt.com")},{name:"Realme",logo:logo("realme.com")},
 ],
 camera:[
  {name:"Canon",logo:logo("canon.com")},{name:"Nikon",logo:logo("nikon.com")},{name:"Sony",logo:logo("sony.com")},
  {name:"Fujifilm",logo:logo("fujifilm.com")},{name:"Panasonic",logo:logo("panasonic.com")},{name:"GoPro",logo:logo("gopro.com")},{name:"DJI",logo:logo("dji.com")},
 ],
 pendrive:[
  {name:"SanDisk",logo:logo("sandisk.com")},{name:"Kingston",logo:logo("kingston.com")},{name:"HP",logo:logo("hp.com")},
  {name:"Samsung",logo:logo("samsung.com")},{name:"Transcend",logo:logo("transcend-info.com")},{name:"Strontium",logo:logo("strontium.biz")},{name:"Lexar",logo:logo("lexar.com")},
 ],
 computer:[
  {name:"Dell",logo:logo("dell.com")},{name:"HP",logo:logo("hp.com")},{name:"Lenovo",logo:logo("lenovo.com")},
  {name:"ASUS",logo:logo("asus.com")},{name:"Acer",logo:logo("acer.com")},{name:"MSI",logo:logo("msi.com")},
  {name:"LG",logo:logo("lg.com")},{name:"Samsung",logo:logo("samsung.com")},
 ],
};
