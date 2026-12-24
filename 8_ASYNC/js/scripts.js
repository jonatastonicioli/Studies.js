// // 1 - setTimeout()
// //executar uma função depois de um determinado período de tempo

// console.log("Ainda não executou")

// setTimeout(function(){  //espera dois segundos para executar setTimeout(funcao, tempo);
//     //console.log("Isso apareceu depois de 2 segundos")
// }, 2000)

// console.log("Ainda não executou 2")

// // 2 - setInverval()
// // executa a funcao repetidas vezes depois de um periodo de tmepo

// setInterval(function(){
//     //console.log("Isso vai ser repetido a cada 3 segundos")
// }, 3000)

// // 3 - Promise
// //representa a conclusão ou falha de uma operação assíncrona

// const minhaPromise = new Promise(function(resolve, reject){
//     const sucesso = true;

//     if (sucesso){
//         resolve("Operação realizada com sucesso")
//     }else{
//         reject("Operação falha")
//     }
// })

// minhaPromise.then(function(resultado){
//     console.log(resultado)

// })

// minhaPromise.catch = (resultado) =>{
//     console.log(resultado)
// }

// // 4 - Erros nas promises

// Promise.resolve(4 * "dsa")
// .then((n) =>{
//     if(Number.isNaN(n)){
//         throw new Error ("Valores Inválidos")
//     }

//     console.log(`Valor válido: ${n}`)
// })

// .catch((err) => console.log(`Um erro ocorreu: ${err}`))

// //5 - Reject na promise

// function checkNumber(n){
//     return new Promise((resolve, reject) =>{

//         if (n>10){
//             resolve("Deu certo")
//         }
//         else{
//             reject("Deu erro")
//         }
//     })
// }

// const a = checkNumber(20)

// const b = checkNumber(10)

// console.log(a, b)

// // 6 - Resolvendo varias promisses

// const p1 = new Promise ((resolve, reject) => { // demora um segundo pra ser exec

//     setTimeout(()=>{
//         resolve(10)
//     },3000)
// })

// const p2 = Promise.resolve("Isso é uma promise ja resolvida")

// const p3 = new Promise (function(resolve, reject){
//     if(30>20){
//         resolve(30)
//     }else{
//         reject("Erro")
//     }
// })

// Promise.all([p1, p2, p3]).then((values) => console.log(values)) //executa as 3 promises ao msm tempo, ou seja espera a mais lenta

// // 7 - async functions

async function somar(a, b){
    return a + b
}

//minhaPromise.then(FUNÇÃO_QUE_SERÁ_EXECUTADA_QUANDO_A_PROMISE_FOR_RESOLVIDA);
somar(2,4).then((valor) =>{ //valor recebe o return da funcao somar 
    console.log(valor)
})

//========= Sintaxe async functionsl
async function oi(a,b) {
    return a+b
    
}
oi(6,8).then((value) => {
    console.log(value)
})
//==========


//8 - Instrução await

const promessa = new Promise((resolve, reject) =>{ //promisse que demora 3 segundos
    setTimeout(() =>{
        resolve ("oi")
    },3000)
})

async function chamadaAsync() {
    console.log("Chamando a promise e esperando o resultado")
    const result = await promessa
    console.log(`O resultado chegou: ${result}`)

}

chamadaAsync()

//promisse é um objeto do js que espera o resultado de uma operação que ainda não terminou,
//mas que pode terminar no futuro

// 9 - Generators
// uma funcao que permite retornar diferentes valores a partir de varias chamadas next()

function* gerador(){
    yield 1
    yield 2
    yield 3
}

const chamada = gerador()

console.log(chamada.next().value)
console.log(chamada.next())
console.log(chamada.next())






















