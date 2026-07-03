const qrText=document.getElementById("qrText");

const qrCode=document.getElementById("qrCode");

const generateBtn=document.getElementById("generateBtn");

const clearBtn=document.getElementById("clearBtn");

const downloadBtn=document.getElementById("downloadBtn");

downloadBtn.disabled=true;

let generated=false;

generateBtn.addEventListener("click",generateQR);

function generateQR(){

    const text=qrText.value.trim();

    if(text===""){

        alert("Please enter text or URL.");

        return;

    }

    qrCode.innerHTML="";

    new QRCode(qrCode,{

        text:text,

        width:220,

        height:220

    });

    qrCode.classList.add("fadeIn");

    generated=true;

    downloadBtn.disabled=false;

}

clearBtn.addEventListener("click",()=>{

    qrText.value="";

    qrCode.innerHTML="";

    generated=false;

    downloadBtn.disabled=true;

});

downloadBtn.addEventListener("click",()=>{

    if(!generated){

        return;

    }

    setTimeout(()=>{

        const img=qrCode.querySelector("img");

        if(img){

            const link=document.createElement("a");

            link.href=img.src;

            link.download="QRCode.png";

            link.click();

        }

    },300);

});

qrText.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        generateQR();

    }

});