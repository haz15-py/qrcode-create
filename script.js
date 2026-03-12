let storedData = {};
let qrInstance = null;
let currentLang = "ar";

const translations = {
ar:{
title:"إصدار ملصق ذكي",
placeholder:"أدخل لوحة السيارة أو الهوية",
next:"التالي",
choose:"اختر طريقة الاستلام",
delivery:"شحن الملصق الى عنوانك",
pickup:"استلام الملصق من مكتب الإيجار",
issued:"تم إصدار الملصق",
download:"تحميل QR",
new:"إصدار جديد"
},
en:{
title:"Smart Tag Issuance",
placeholder:"Enter National ID",
next:"Next",
choose:"Choose Delivery Method",
delivery:"Ship to your Address",
pickup:"Pick up from Rental Office",
issued:"Tag Successfully Issued",
download:"Download QR",
new:"New Issuance"
},
fr:{
title:"Émission d'Étiquette Intelligente",
placeholder:"Entrez l'identité",
next:"Suivant",
choose:"Choisissez la méthode",
delivery:"Livrer à votre adresse",
pickup:"Retirer au bureau",
issued:"Étiquette Émise",
download:"Télécharger QR",
new:"Nouvelle Émission"
},
ur:{
title:"اسمارٹ ٹیگ اجراء",
placeholder:"شناختی نمبر درج کریں",
next:"اگلا",
choose:"طریقہ منتخب کریں",
delivery:"گھر بھیجیں",
pickup:"دفتر سے وصول کریں",
issued:"ٹیگ جاری ہوگیا",
download:"QR ڈاؤن لوڈ کریں",
new:"نیا اجراء"
}
};

const languages = [
"Arabic - العربية","English","Mandarin Chinese","Hindi","Spanish",
"French","Bengali","Portuguese","Russian","Urdu","Indonesian",
"German","Japanese","Swahili","Marathi","Telugu","Turkish",
"Tamil","Cantonese","Korean","Vietnamese","Italian","Thai",
"Gujarati","Polish","Ukrainian","Malay","Persian",
"Dutch","Pashto","Romanian","Czech","Greek","Hungarian",
"Swedish","Belarusian","Hebrew","Amharic","Azerbaijani",
"Kazakh","Serbian","Bulgarian","Danish","Finnish",
"Norwegian","Slovak","Croatian","Lithuanian","Slovenian"
];

window.onload = function(){
  setLanguage("ar");

  const select = document.getElementById("language");
  languages.forEach(lang=>{
    const option=document.createElement("option");
    option.value=lang;
    option.textContent=lang;
    select.appendChild(option);
  });
};

function setLanguage(lang){
  currentLang=lang;

  document.documentElement.lang=lang;

  if(lang==="ar"||lang==="ur"){
    document.body.style.direction="rtl";
  }else{
    document.body.style.direction="ltr";
  }

  document.getElementById("title").innerText=translations[lang].title;
  document.getElementById("nationalId").placeholder=translations[lang].placeholder;
  document.getElementById("nextBtn").innerText=translations[lang].next;
  document.getElementById("chooseMethod").innerText=translations[lang].choose;
  document.getElementById("deliveryBtn").innerText=translations[lang].delivery;
  document.getElementById("pickupBtn").innerText=translations[lang].pickup;
  document.getElementById("issuedTitle").innerText=translations[lang].issued;
  document.getElementById("downloadBtn").innerText=translations[lang].download;
  document.getElementById("newBtn").innerText=translations[lang].new;
}

function goToOptions(){
  const id=document.getElementById("nationalId").value;
  if(id.trim()===""){alert("Required");return;}
  storedData.id=id;
  document.getElementById("step1").classList.add("hidden");
  document.getElementById("step2").classList.remove("hidden");
}

function issueTag(method){
  document.getElementById("step2").classList.add("hidden");
  document.getElementById("step3").classList.remove("hidden");

  const fakeCode="TAG"+Math.floor(Math.random()*1000000000);

  const qrData=JSON.stringify({
    id:storedData.id,
    method:method,
    tag:fakeCode,
    issued_at:new Date().toISOString()
  });

  document.getElementById("issueInfo").innerText=qrData;

  document.getElementById("qrcode").innerHTML="";
  qrInstance=new QRCode(document.getElementById("qrcode"),{
    text:qrData,
    width:200,
    height:200
  });
}

function downloadQR(){
  const img=document.querySelector("#qrcode img");
  if(!img) return;
  const link=document.createElement("a");
  link.href=img.src;
  link.download="smart_tag_qr.png";
  link.click();
}

function reset(){
  location.reload();
}