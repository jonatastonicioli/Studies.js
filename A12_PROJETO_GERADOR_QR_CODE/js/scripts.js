const containerQR = document.querySelector(".containerQR")
const qrCodebtn = document.querySelector("#button")

const qrCodeInput = document.getElementById("textInput")

const qrCodeImg = document.querySelector("#qr-code img")

console.log(qrCodeImg)

console.log(qrCodeInput)

console.log(containerQR)
console.log(button)


//Eventos

//Gerar qrCode
function generateQRCode(){

    const qrCodeInputValue = qrCodeInput.value
    
    if(!qrCodeInputValue) return 

    qrCodebtn.value = "Gerando Código..."

    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`

    console.log(qrCodeInputValue) // pegando o input do usuario

    qrCodeImg.addEventListener("load", ()=>{ // espera a api responde para mostar o qr code

        containerQR.classList.add("activate") //adiciona uma classe CSS chamada activate ao elemento armazenado na variável containerQR

        qrCodebtn.value = "Código criado!"
    })
}

button.addEventListener("click", (e)=>{
    e.preventDefault() //não recarregar a pg
    generateQRCode()

})

//Se não utilizasse forms para enter dar certo
// qrCodeInput.addEventListener("keydown", (e)=>{
//      //não recarregar a pg
//     console.log(e.key)

//     if(e.key == "Enter")

//     generateQRCode()

// })

// Limpar área do QR code

qrCodeInput.addEventListener("input", ()=>{ 
//evento disparado a cada modificação de caracter do input
    if (!qrCodeInput.value){
    containerQR.classList.remove("activate")

    qrCodebtn.value = "Gerar QR CODE"

}
})




