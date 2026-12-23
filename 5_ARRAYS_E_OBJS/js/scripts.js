// 1- Arrays

const lista = [1, 2, 3, 4, 5]

console.log(lista)
console.log(typeof(lista))

const itens = ["Jônatas", true, 2, 4.12, []];
console.log(itens)

// 2 - Mais sobre arrays

console.log(itens[0]) //acessando individualmente 

// 3 - Propriedades

const numbers = [1,2,3]

console.log(numbers.length) //retorna tamanho da lista

console.log(numbers["length"]) //retorna tamanho da lista

const meuNome = "Jônatas"

console.log(meuNome.length) //retorna quantos caracteres uma string tem

// 4 - Métodos

const otherNumbers = [1,2,3]

const number = numbers.concat(otherNumbers) //concatenando duas listas usando o metodo concat

console.log(number)

const text = "meu texto"

console.log(text.toUpperCase()) //texto para maiusculo
console.log(text.indexOf("t")) //retorna o indice do caracter passado como parametro

// 6 - Objects Literals, cada linha é uma propriedade

const person = {
    name: "Jônatas",
    idade: "19"
}

console.log(person)
console.log(person.name)
console.log(person.idade)
console.log(typeof person)

//7 - Criando e deletando propriedades

const car = {
    Modelo: "Prisma",
    Ano: "2008",
    Cor: "Cinza"
}

console.log(car)

car.Marca = "Chevrolet" //adicionando propriedade no objeto

console.log(car)

delete car.Ano

console.log (car) //deletando propriedades de um objeto

// 7 - Mais sobre objetos
// é possivel modificar as proprieadades de um objeto const

const eu = {
    nome: "Jônatas",
    idade: "19",
    altura: "1,90"
}

console.log(eu instanceof Object) //true o object literal é uma instancia da classe objeto

const voce = {
    c: [] 
}

Object.assign(voce,eu) //destino, origem - copia as informações de um objeto para outro

console.log(voce)

// 8 - Conhecendo melhor os objetos

console.log(Object.keys(eu)) //KEYS retorna apenas os nomes das propriedades
console.log(Object.entries(eu)) // ENTRIES retorna o objeto inteiro em formato de array de arrays

// 9 - Mutação

const a = {
    nome : "Jônatas"
}

const b = a

console.log(b)

console.log(a)

console.log(a === b)

a.faz = "Strogonoff"

console.log(b)

delete b.nome

console.log(a)
// ou seja a e b são referência para o msm objeto, cada alteração feita em um tb é aplicada no outro
// diferentemente do object.assing que realmente cria um objeto novo

//10 - Loop em array

const users = ["jonatas", "ailton", "lucas"]

for(let i = 0; i<users.length; i++){
    console.log(`Listando o usuário: ${users[i]}`)
}


//11 - Push e Pop, adicionar ou remover itens do array no FIM do array

const array = ["a", "b", "c"]

array.push("oi") // PUSH é tipo o append

console.log(array)
console.log(array.length)

array.pop() // REMOVE o último item da lista ("oi")

console.log(array)

const itemRemovido = array.pop() // ("c")

console.log(`O item removido foi: ${itemRemovido}`)

//12 - SHIFT e UNSHIFT, adicionar ou remover itens do array no início do array

const arrayNumbers = ["1", "2", "3"]

const remove = arrayNumbers.shift() // remove elementos do início da lista

console.log(remove)
console.log(arrayNumbers)

arrayNumbers.unshift("0", "1") //adiciona elementos no começo da lista
console.log(arrayNumbers)

// 13 - IndexOf e LastIndexOf

const letras = ["a", "b", "b", "d", "e"]

const indiceInicio = letras.indexOf("b")
const indiceFinal = letras.lastIndexOf("b")

console.log(indiceInicio)
console.log(indiceFinal)

// 14 - Slices de Array

const testeSlice = ["a", "b", "c", "d", "e"]

const subArray = testeSlice.slice(2,4) //não insere o quarto, (indice inicial inclusivo, indice final exclusivo)

console.log(subArray)
console.log(testeSlice)

const subArray2 = testeSlice.slice(2)

console.log(subArray2) //pega do indice 2 em diante

// 15 - Foreach (percorre elementos do array)

const alphabet = ["a", "b", "c", "d", "e"]

alphabet.forEach((letra) =>{
    console.log(`A letra é: ${letra}`)

})

const fichas = [
    {nome: "Jônatas", idade: 19},
    {nome: "Júlio", idade: 20},
    {nome: "Miguel", idade: 13}
]

fichas.forEach((ficha) =>{
    console.log("A ficha é: ", ficha)
})

// 16 - Includes

const marcas = ["Fiat", "BMW", "Jaguar"]

console.log(marcas.includes("Fiat")) //true
console.log(marcas.includes("Chevrolet")) //false

if (marcas.includes("BMW")){
    console.log("Há carros da marca BMW!")
}

// 17 - Reverse

const testeReverse = [1, 2, 3, 4, 5]

testeReverse.reverse()

console.log(testeReverse) //inverte a lista 

//=========Métodos de String ==========//
// 18 -Trim, retira caracteres especiais (espaços, \n) do início e final de strings

const string = "        \n          Meu nome é Jônatas      "

console.log(string)

const stringNova = string.trim()

console.log(stringNova)

// 19 - Padstart
// adicionar caracteres no início de uma string até ela atingir um determinado tamanho.
const testePad = "7"

const padTestado = testePad.padStart(4, "0")

console.log(testePad)
console.log(padTestado)

const padTestadoEnd = testePad.padEnd(4,"0")

console.log(padTestadoEnd)

// 20 - Split
//dividir uma string em várias partes, transformando-a em um array

const meuNomeEh = "Jônatas Tonicioli das Neves"

const arrayMeuNome = meuNomeEh.split(" ")

console.log(arrayMeuNome)

// 21 - Join
// tranforma uma lista em uma string, ao contrário do split

const meuNomeEmArray = ["Jônatas", "Tonicioli", "das", "Neves"]

const meuNomeEmString = meuNomeEmArray.join("-")

console.log(meuNomeEmString)

// 22 - Repeat

const testeRepeat = "Isso vai ser repetido "

console.log(testeRepeat.repeat(40))

// 23 - Rest Operator
// utilizado para receber indenifidos parametros em uma funcao

const somaInfinita = (... args) =>{

    let total = 0

    for (let i = 0; i < args.length; i++){
        total += args[i]
    }

    return total
}

console.log(somaInfinita(3,4,5,2,5))

// 24 - For Of
// Um for mais simples, igual o for do python

const somaInfinita2 = (...args) =>{

    let total = 0

    for (const i of args){
        total += i
    }
    return total
}

console.log(somaInfinita2(20, 20, 20, 7))

// 25 - Destructuring em objetos

// permite extrair valores de arrays ou propriedades de objetos e armazená-los em variáveis de maneira mais simples
// sem precisar acessar propriedades ou indices

const detalhesUsuario = {
    nome: "Jônatas",
    idade: 19,
    hobbie: "estudar"
}

const {nome, idade, hobbie} = detalhesUsuario

console.log(nome) // sem destructuring console.log(detalhesUsuario.nome)
console.log(idade) // sem destructuring console.log(detalhesUsuario.idade)
console.log(hobbie) // sem destructuring console.log(detalhesUsuario.hobbie)

//se quiser renomear a variavel criada basta usar o dois pontos dps do nome da propriedade

const {nome: name, idade: age, hobbie: hobbieEmIngles} = detalhesUsuario

console.log(name)
console.log(age)
console.log(hobbieEmIngles)

// 26 - Destructuring em arrays
// em arrays o nome não importa mas a ordem das variaveis sim

const pessoas = ["Jonatas", "Aline", "Bruno", "Caua"]

const [pessoa1, pessoa2, pessoa3, pessoa4] = pessoas;

console.log(pessoa1)
console.log(pessoa2)
console.log(pessoa3)
console.log(pessoa4)

// 27 - JSON

const meuJson = '{"nome": "jonatas","idade": 19,"skills": ["JavaScript", "PHP"]}'

console.log(typeof meuJson)

// 28 - JSON para objeto e objeto para JSON (JSON.parse e JSON.stringify)
// usado para convertor json para objeto e objeto apra json fazendo a comunicacação

const myObject = JSON.parse(meuJson)

console.log(myObject)

myObject.isOpentoWork = true // inserindo propriedade

console.log(myObject)
 
delete myObject.nome //deletando propriedade

console.log(myObject) 

//exemplo de parse com json inválido, da erro

const badJson = '{"nome"; JonatasSemAspas, "idade": 19}'

// const myBadObject = JSON.parse(badJson) !!!da erro!!!

// console.log(myBadObject)  !!!da erro!!!

//convertendo um objeto para json

const myNewJson = JSON.stringify(myObject)
console.log(myNewJson)

