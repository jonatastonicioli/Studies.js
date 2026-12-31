// 1- Diferença entre var, let e const

var x = 10
var y = 15

if (y>10){
    var x = 12
    console.log(x)
}

console.log(x) //var ultrapassa o escopo de bloco


let a = 10
let b = 15

if (y>10){
    let a = 12
    console.log(a)
}

console.log(a)

// 2 - Arrow Function

function soma(a,b){ //funcao normal
    return a+b
}

const sum = (a,b) => a+b //arroq function sem escopo

console.log(soma(1,2))
console.log(sum(4,3))

const saudacao = (nome) =>{

    if (nome){
        console.log(`Hello, ${nome}`)
    }else{
        console.log("Hello")
    }
}
saudacao("jonjon")

const user = {
    nome: "Jônatas",

    sayUserNameArrow(){ //nn precisa usar 'function' dentro ded objetos
        setTimeout(()=>{
            console.log(this)
            console.log(`Username: ${this.nome}`) // o this é o objeto se usar arrow functoion
        }, 2000)
    },

    sayUserName(){
        setTimeout(function(){
            console.log(this)
            console.log(`Username: ${this.nome}`) // o this nn é o obejto user por conta da funcao
        },2200)
    }
}

// user.sayUserNameArrow()
// user.sayUserName()

// 3 - Filter

array = [1, 2, 3, 4, 5, 6]

const arrayFiltrado = array.filter((e) =>{ // o filter ja percorre a lista inteira sozinho
    if(e>=3) return e
})

console.log(arrayFiltrado)

const users = [
    {nome:"Jonatas", available: true},
    {nome:"Lucas", available: false},
    {nome:"Julio", available: true},
    {nome:"Lucio", available: false},
    {nome:"Denis", available: true}
]

const availableUsers = users.filter((e)=>{
    if(e.available){
        return e
    }
})

console.log(availableUsers)

// 4 - Map

const products = [
    {nome: "jeans", preco: 89, categoria: "roupas"},
    {nome: "fogao", preco: 1859, categoria: "eletro"},
    {nome: "microondas", preco: 200, categoria: "eletro"},
    {nome: "camisa", preco: 89, categoria: "roupas"},
    {nome: "tenis", preco: 89, categoria: "calcados"},
]

products.map((e)=>{
    if (e.categoria == "eletro"){
        e.onSale = true
    }
})

console.log(products)

// 5 - Template Literals

const userName = "Jônatas"
const idade = 19

console.log(`Meu nome é ${userName} e tenho ${idade} anos`)

// 6 - Destructuring

const nomes = ["Jônatas", "Lucas", "Ailton"] 

const [n1, n2, n3] = nomes

console.log(n1)
console.log(n2)
console.log(n3)

const productDetails = {
    nome: "Mouse",
    preco: 20,
    categoria: "periferico"

}

const {nome: novoNome, preco, categoria} = productDetails

console.log(`O nome do produto é ${novoNome} seu preco é ${preco} sua categoria é ${categoria}`)

// 7 - Spread Operator em arrays

const a1 = [1, 2, 3]
const a2 = [4, 5 ,6]

const a3 = [...a1, ...a2]

console.log(a3)

const a4 = [0, ...a3, 7]

console.log(a4)

a2.forEach((e)=>{
    a1.push(e)
})

console.log(a1)

carBrand = {marca: "VW"}
carModel = {modelo: "Gol"}
carColor = {cor: "Cinza"}

car = {...carModel, ...carBrand, ...carColor}

console.log(car)

// 8 - Classes

class Carro{
    constructor (modelo, cor, ano, preco1){
        this.modelo = modelo
        this.cor = cor
        this.ano = ano
        this.preco1 = preco1
    }

    desconto(){
        this.preco = this.preco1*0.9
    }
}

const gol = new Carro("gol", "branco", "2007", 2000)

gol.desconto()

console.log(gol)

// 9 - Henrança

class CarroComAtributos extends Carro{
    constructor(modelo, cor, ano, preco1, descricoes){
        super(modelo, cor, ano, preco1)
        this.descricoes = descricoes

    }
    mostrarCores(){
        this.descricoes.forEach((e)=>{
            console.log(`As cores são: ${e}`)
        })
    }
        
}

const meuCarro = new CarroComAtributos("Lancer", "Azul", "2018", 2000, ["Muito bom", "Show", "Legal"])

console.log(meuCarro)
meuCarro.mostrarCores()