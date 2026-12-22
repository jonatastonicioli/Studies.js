// 1 - Criando uma função

function bomdia(){
    return "Bom dia"
}

console.log(bomdia())

const minhaFuncaoemVariavel = function() {
    console.log("Minha função em variável")
}

minhaFuncaoemVariavel()

function funcaoComParametro (text){
    console.log(`Imprimindo texto: ${text}`)
}

funcaoComParametro("Imprimindo uma coisa")
funcaoComParametro("Imprimindo outra coisa")

// 2 - Return

function funcaoSoma(a, b){
    soma = a + b 
    return soma
}

console.log(funcaoSoma(5,6))

// 3 - Escopo da função

let x = 10

function testandoEscopo(){
    let x = 11
    console.log(`X dentro da função: ${x}`)
}

testandoEscopo()
console.log(`X fora da função: ${x}`)

// 4 - Escopo Aninhado
// um escopo interno consegue acessar as variáveis dos escopos externos, mas o contrário nn é verdade

let a = 1
function externa(){
    let b = 2
    function interna(){
        let c = 3

        console.log(a, b, c)
    }
    interna();
}
externa()

// 5 - Arrow Functions

const arrowFunction = () =>{
    console.log("Esta é uma arrow function")
}

arrowFunction()

const parOuImpar = (num) =>{
    if(num%2 == 0){
        console.log(`O número é par`)
    }else{
        console.log(`O número é ímpar`)
    }
}


// 6 - Arrow Function reduzida 
parOuImpar(3)

const somaArrow = (a, b) => a+b //arrowFunction em uma linha sem return e chaves

console.log(somaArrow(5,4))

const raizQuadrada = (a) => a**(1/2)  //arrowFunction em uma linha sem return e chaves

console.log(raizQuadrada(6))

// 7 - Parâmetro Opcional

const multiplicacao = (a,b) => {
    if (b === undefined){
        return a*2
    }

    return a*b
}

console.log(multiplicacao(3))
console.log(multiplicacao(3,9))



const saudacao = (name) =>{ //se não passar name, name é undefined
    if (!name){ //!undefined vira true
        console.log("Você não está logado")
    }else{
        console.log(`Olá, ${name}`)
    }
}

saudacao()
saudacao("jon")

// 8 - Valor Default

const multiplicar = function (a , b = 2){
    console.log(a*b)
}

multiplicar(4)
multiplicar(4,100)

const greeting = (name = "SEM NOME") => `Bom dia ${name}`

const saudar = (name, saudacao = "Oi") =>{
    return `${saudacao}, ${name}`
}

console.log(saudar("Jonatas"))
console.log(saudar("Jonatas", "Bom dia!"))

// 9 - Closure
//reaproveitamento do escopo interno de uma função
//mantendo os valores de uma execução

const multiplicationClosure = (n) =>{
    return (m) =>{
        return n*m;
    }
}

const c1 = multiplicationClosure(5); //valor 5 armazenado
const c2 = multiplicationClosure(6); //valor 6 armazenado

console.log(c1)
console.log(c2)

console.log(c1(2))
console.log(c2(4))

// Recursão
//quando uma função chama ela mesma

const recursion = (n, m) =>{
    if(n < 10){
        console.log("A função parou de executar")
    } else {

        const x = n-m

        console.log(x)

        recursion(x,m)
    }
}

recursion(100,3)

function fatorial(x){
    if (x===1){
        return 1;
    } else{
        return x * fatorial(x-1)
        
    }
}

const result = fatorial(5)

console.log(`O fatorial é: ${result}`)
