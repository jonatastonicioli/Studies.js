// 1 - Movendo-se pelo DOM

console.log(document.body) //acessa todos os elemtnos

console.log(document.body.childNodes[6].childNodes) // childNodes mostra todos os nós filhos
console.log(document.body.childNodes[6].childNodes[1].textContent)

// 2 - Selecionando elementos por TAG
const listaTag = document.getElementsByTagName("li") // selecionar elementos por tag HTML passando ele como parametro

console.log(listaTag)

// 3 - Selecionando elemento por ID, retorna um único elemento
const selecionaID = document.getElementById("main-container")
console.log(selecionaID)

// 4 - Selecionando elementos por classe
 
const listaClasse = document.getElementsByClassName("product")
console.log(listaClasse)

//5 - Selecionando os elemtnso por CSS

const productQuery = document.querySelectorAll(".product")  //seleciona todos os products

console.log(productQuery)

const mainContainer = document.querySelector("#main-container") // seleciona o main container, retonar apenas um pois nao tem o all
console.log(mainContainer)

//===Alterando o HTML, adiconando, removendo e alterando elementos 


// 6 - InsertBefore,  elementoPai.insertBefore(novoElemento, elementoReferencia);

const p = document.createElement("p")

console.log(p)

const title = document.getElementById("title")

const header1 = title.parentElement //pegando o header sendo pai de title

const header = document.getElementsByTagName("header") //pegando uma coleção de headers procurando pelo nome da tag

console.log(header[0]) // pegando o primeiro header da coleção para conseguir acessá-lo
console.log(header1)

header[0].insertBefore(p, title)

console.log(header[0])

// 7 -appendChild, adicionar um elemento como último filho de outro elemento.

const meusUls = document.querySelector("nav ul") // acessando a lista nn ordenada

const meuP = document.createElement("p")

meusUls.appendChild(meuP)

//8 - replaceChild, trocar um elemento por outro

const meuH2 = document.querySelector("#main-container div h2")

const minhaDiv = meuH2.parentElement

const meuH3 = document.createElement("h3")

meuH3.textContent = "Produto 1 novo"

minhaDiv.replaceChild(meuH3, meuH2)

// 9 - createTextNode

const text = document.createTextNode("Esse é um exemplo com createTextNode")

console.log(text)

const meuNovoH3 = document.createElement("h3")

meuNovoH3.appendChild(text) //colocando o text na tag h3

console.log(meuNovoH3) 

const meuMain = document.querySelector("#main-container")

meuMain.appendChild(meuNovoH3)

// 10 - Trabalhando com atributos, setando e consultado atributos

const firstLink = document.querySelector("li a")

console.log(firstLink)

firstLink.setAttribute("href", "https://google.com")

firstLink.textContent = "OK Google"

console.log(firstLink.getAttribute("href"))

firstLink.setAttribute("target", "_blank") // abre em uma nova aba

// 11 - Altura e largura dos elementos

const footer = document.querySelector("footer")

console.log(footer)

console.log(footer.offsetWidth) //inclue border
console.log(footer.offsetHeight)

console.log(footer.clientWidth) //nn inclue border
console.log(footer.clientHeight)

// 12 - Posicao do elemento

const firstProduct = document.querySelector("main div h2")

console.log(firstProduct)
console.log(firstProduct.getBoundingClientRect())

// 13 - Estilizando elemento no JS com o método style

const meuHeader = document.querySelector("header")

console.log(meuHeader)

meuHeader.style.backgroundColor = "gray"
meuHeader.style.color = "red"

// 14 - Alterando estilo de vários elementos, quando retorna lista que fazer um loop

const lista = document.querySelectorAll("li") 

console.log(lista)

for (const i of lista){
   i.style.backgroundColor = "blue"
}

