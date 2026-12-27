//Seleção dos elementos

const form = document.getElementById("multiplication-form")
const numberInput = document.getElementById("number")
const multiplicationInput = document.getElementById("multiplicator")

const multiplicationtable = document.querySelector("#multiplication-operations")

const multiplicationTitle = document.querySelector("#multiplication-title span")
console.log(multiplicationTitle)

//Funções

const createTable = (number, multiplicator) =>{

    multiplicationtable.innerHTML = ""
    
    for (let i = 0; i<= multiplicator; i++){
        console.log(`${number} * ${i} = ${number*i}`)


        //template String
        const template = `<div class = "row">  
        <div class = "operation"> ${number} * ${i} = </div>
        <div class = "result">${number*i} </div>
        </div>`

        const parser = new DOMParser()

        const htmlTemplate = parser.parseFromString(template, "text/html") //cria outra pagina html

        const row = htmlTemplate.querySelector(".row") //acessar essa pagina html e pega a row criada pelo template

        multiplicationtable.appendChild(row)


    }
}

//Eventos

form.addEventListener("submit", (e)=>{

    e.preventDefault();

    const multiplicationNumber = +numberInput.value
    const multiplicatorNumber = +multiplicationInput.value //+ para tranformar em inteiro, value para extrair o valor

    if(!multiplicationNumber || !multiplicatorNumber) return

    multiplicationTitle.textContent = multiplicationNumber
   
    createTable(multiplicationNumber, multiplicatorNumber)

})