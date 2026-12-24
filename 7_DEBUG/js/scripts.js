// 1 - Strict Mode
//modo mais rígido de progração em js, exemplo sem strict deixa declarar variaveis sem let const ou var

"use strict"

//oi = "testando strict"

const meuObjeto = {
    nome: "jon"
}

meuObjeto.altura = 1.9

delete meuObjeto.altura

console.log(meuObjeto)

// 2 - Console log

// 3 - Debugger

let c = 1
let d = 2

if(c === 1){
    c = d + 2
}

debugger

for(let i = 0; i<d; i++){
    c = c + 2
}

debugger

if (c > 5){
    c = 25
}

// 4 - Tratamento de dados
// verificando se a entrada do usuario esta correta

function isNumber (a){

    const result = Number(a)  // tentar converter para numero

    if (Number.isNaN(result)){
        console.log("Esse valor não é um número")
    }

    else{
        console.log("Esse valor é um número")
    }
    
}

isNumber("a")
isNumber(5)
isNumber({})

// 5 - Exceptions
let x = 10

if (x!=11){
    //throw new Error("O valor de x não pode ser diferente de 11")
}

// 6 - Try catch

try{
    const soma = x + y
}catch(error){
    console.log(`Deu o seguinte erro: ${error}`)
}

// 7 - Finally
//é executada independentemente de haver erro ou nao no try catch

try{
    const array = [] 
    array.push("oi", "legal", "mesa", "cs2") 
  
    console.log(array)
    array.pop()
    console.log(array)
    console.log(array.slice(5,6))

    const divisao = array[-1] / array[1]

    console.log(divisao)

    const ehNumero = Number(array[0])

    if(Number.isNaN(ehNumero))
    {
        throw new Error ("Isso não é um número")
    }
    

}catch(error){

console.log(`Deu o seguinte erro: ${error}`)

}finally{

console.log("Esse bloco vai ser executado sempre, independente de erro ou não")

}

// 8 - Assertions

function validacao(array){
    if (array.length == 0){
        throw new Error("O array tem tamanho zero")
    }else{
        console.log(`O array tem tamanho maior que zero: ${array.length}`)
    }
}

validacao([1])