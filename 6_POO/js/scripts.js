// 1 - Métodos dentro de objetos
const animal = {
    nome: "Osório",
    latir: function () {
        console.log("au, au")
    }
}

animal.latir()

// 2 - Aprofundamento em métodos

const eu = {
    nome: "Jônatas",
    getNome: function () {
        return this.nome
    },
    setNome: function (novoNome) {
        this.nome = novoNome
    }
}

console.log(eu.nome)
console.log(eu.getNome())
eu.setNome("Osório")
console.log(eu.getNome())

// 3 - Prototypes
//permite um objeto utilizar métodos de outros objetos sem ter que copiá-los

const text = "oi"

console.log(Object.getPrototypeOf(text))

const boolean = true

console.log(Object.getPrototypeOf(boolean)) //

// 4 - Mais sobre Prototype, cadeia de prototype

const meuObjeto = {
    nome: "Osório",
    funcao: "latir"
}

console.log(Object.getPrototypeOf(meuObjeto) === Object.prototype) //o meu objeto é um protótipo de Object.prototype do javascript, herdando seus métodos

const meuSegundoObjeto = Object.create(meuObjeto) //criando um prototipo "meu segundo objeto" a partir do "meuObjto"

console.log(meuSegundoObjeto.funcao) // consigo acessar a funcao latir do meuObjeto a partir do meuSegundoObjeto

// 5 - Classes Básicas, com obejct literals

const animais = {
    raca: null,
}

const cachorro = Object.create(animais)

cachorro.raca = "bulldog" 

console.log(Object.getPrototypeOf(cachorro))

console.log(cachorro)
console.log(animais)

const cavalo = Object.create(cachorro)

cavalo.raca = "redDead"

console.log(cavalo)

// 6 - Funções como Classe - função constrututora

function criarCachorro(nome, raca){

    const cachorro = Object.create(criarCachorro)

    cachorro.nome = nome
    cachorro.racao = raca

    return cachorro
}

console.log(criarCachorro("Osório", "SRD"))
console.log(criarCachorro("Osozimbo", "SRD"))

// 7 - Classes do jeito moderno

function Cachorro(nome, raca){ //funcao construtora
    this.nome = nome
    this.raca = raca
}

const osorio = new Cachorro("Osorio", "SRD")

console.log(osorio)

// 8 - Adicionando métodos em funções construtoras dps de sua criação

Cachorro.prototype.uivar = "auuuu" // usando prototype

console.log(Cachorro)

console.log(osorio.uivar)

// 9 - Classes da forma moderna ES6

class ClasseCachorro{
    constructor(nome, raca){
        this.nome = nome
        this.raca=raca
    }
}

const dog = new ClasseCachorro("osorio", "srd")

console.log(dog)


// 10 - Mais sobre classes modernas, metodos nn precisam da palavra function

class Caminhão{

    constructor(eixos, cor){
        this.eixos = eixos
        this.cor = cor
    }

    descricao (){
        console.log(`Esse caminhão tem ${this.eixos} eixo e é ${this.cor}`)
    }
}

const scania = new Caminhão(7,"Laranja")

scania.descricao()

Caminhão.prototype.motor = "V8"

const volvo = new Caminhão(10,"Roxo")

console.log(volvo.motor)


// 11 - Override

class Carro{
    constructor(modelo, ano){
        this.modelo = modelo
        this.ano = ano
    }
}

const prisma = new Carro("Prisma", "2009")

Carro.prototype.cor = "Cinza"

const gol = new Carro("Gol", "2017")

console.log(gol.cor)

// 12 - Symbols em classes
// symbols para identificador unico

class Aviao{
    constructor(marca, turbina){
        this.marca = marca
        this.turbina = turbina
    }
}

const asas = Symbol()
const pilotos = Symbol()

Aviao.prototype[asas] = 2
Aviao.prototype[pilotos] = 3

const boeing = new Aviao("boeing", 2)

console.log(boeing)

console.log(boeing[asas])
console.log(boeing[pilotos])

// 13 - Getters e Setters

class meuCarro{
    constructor(modelo, ano, cor, tags){
        this.modelo = modelo
        this.ano = ano
        this.cor = cor
        this.tags = tags
    }
    get getModelo(){
        return this.modelo
    }

     get getAno(){
        return this.ano
    }

    get getCor(){
        this.cor
    }

    set setModelo (modelo){
        this.modelo = modelo
    }

    set setAno (ano){
        this.ano = ano
    }
    set setCor(cor){
        this.cor = cor
    }

    set adicionarTags(tags){
        const arrayTags = tags.split(", ") // tranforma string em array
        this.tags = arrayTags
    }
}

const civic = new meuCarro("civic","2012","preto")

console.log(civic.getModelo)
console.log(civic)
civic.adicionarTags = "barato, bom, bonito" // sem o set ia declarar assim civic.adicionarTags("barato", "bom", "bonito")
civic.setCor = "roxo"
console.log(civic)

//14 - Herança
//uma classe pode herdar propriedades de outra pro meio de herança (extends)

class meuAnimal {
    constructor(nome, idade){
        this.nome = nome
        this.idade = idade
    }

    saudacao(){
        console.log("Voce acessou a classe meuAnimal!")
    }
}

class meuCachorro extends meuAnimal{
    constructor(nome, idade, raca){
        super(nome, idade) //usando super chamar o construtor da classe pai para colocarmos uma nova propriedade (raca)

        this.raca = raca
    }
}

const meuOsorio = new meuCachorro("osorio", 1, "SRD")

console.log(meuOsorio)
meuOsorio.saudacao() //acessando saudacao da classe pai

//14 - Operador Instanceof
 // objeto --> classe
console.log(meuOsorio instanceof meuAnimal)

const txt = "oi"
console.log(txt instanceof String)