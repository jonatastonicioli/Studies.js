
// Variáveis
let nome = "Jônatas"

console.log(nome)

nome = "Tonicioli"

console.log(nome)

const idade = 31; //const não permite troca de valores, se tentar da erro

console.log(idade)

// idade = 19

// console.log(idade)

// 2 - Mais sobre variáveis

// let 2teste = "inválido"
// let teste@ = "inválido"

let a = 10, b = 20, c = 30

console.log(a, b, c)

nomeCompleto = "Jônatas Tonicioli"
nomecompleto = "Tonicioli Jônatas"

console.log(nomeCompleto)
console.log(nomecompleto) //js é case sensitive

// 3 - Prompts

//const idade1 = prompt("Digite sua idade")

//console.log(`Sua idade é ${idade1}`)

// 4 - Alert

// alert("Testando")

// const z = 10

// alert(`Meu número é ${z}`)

// 5 - Math

console.log(Math.max(10, 13, 2, 3, 20)) //retornar o maior numero

console.log(Math.floor(3.14)) // arredonda para baixo
console.log(Math.ceil(5.13)) //arredonda para cima

// 6 - Console
console.log("Teste!")

console.error("Isso é um erro")
console.warn("Você foi avisado")

// 7 - If's

const m = 10

if (m>5){
    console.log("M é maior que 5")
}

const user = "João"

if (user === "João"){
    console.log("Seu nome é João!")
}

if (user === "Maria"){
    console.log("Seu nome é Maria!")
}

// 8 - Else's

const eu = "Jônatas"

if (eu === "Jônatas"){
    console.log("Você é o Jônatas")
}else{
    console.log("Você não é o Jônatas")
}

// Else if's

const num = 2;

if (num>=10){
    console.log("O número é maior ou igual a 10")
}else if(num>=5)
    console.log("O número é maior ou igual a 5 e menor que 10")
else{
    console.log("O número é menor que 5")
}

// 10 - While

let contador = 0

while(contador!=10){
    contador++
    console.log(contador)
}

// Loop infinito

// let x = 10

// while (x>5){
//     console.log(`Imprimindo ${x}`)
// }

// 11 - Do while

let cont = 0

do{
    console.log(`Valor de cont: ${cont}`)
    cont++
}while(cont != 10)

// 12 - For

for (let i=0; i<10; i++){
    console.log(`O i vale: ${i}`)
}

//13 - Identar o código

//14 - Break, quebra o laço

for (let i = 0 ; i<10; i++){
    if (i==6){
        break
    }
    console.log(i)
}

// 15 - Continue, pula aquela execução do laço

for (let i = 0; i<10; i++){
    if (i==3){
        continue // vai pular o 3
    }
    console.log(i)
}

for (let i = 0; i < 10; i++){
    if(i%2 == 0){
        console.log("O número é par")
        continue
    }
    console.log(i)
}

// 16 - Switch

const escolha = "Advogado"

switch(escolha){
    case "Advogado":
        console.log("Escolha 1")
        break
    case "Professor":
        console.log("Escolha 2")
        break
    case "Programador":
        console.log("Escolha 3")
        break
    default:
        console.log("Nenhuma escolha foi correta")
}