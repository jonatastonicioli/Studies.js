// 1 - NUMBER
console.log(typeof 2); 
console.log(typeof 3.14); 
console.log(typeof -43); 

// 2 - Operações Aritméticas
console.log(1+2);
console.log(1-5);
console.log(10/5);
console.log(12*5);

// 3 - Special Numbers
console.log(typeof Infinity)
console.log(typeof -Infinity)
console.log("oi"* 2) //NaN Not A Number
console.log(typeof NaN)

// 4 - Strings

console.log("Um texto")
console.log('Um texto')
console.log(`Um texto`)

// 5 - Símbolos Especiais em String

console.log("Testando a quebra de \n linha")
console.log("Espaçamento de \t tab")

// 6 - Concatenação

console.log("Oi" + " tudo" + " bem")

// 7 - Template Strings, Interpolação (Tipo f-string em python)
// Usar Crases
console.log(`A soma de 2+2 é ${2+2}`)

// 8 - Boolean
console.log(typeof true)
console.log(true)
console.log(20>30)
console.log(10>5)

// 9 - Comparações
console.log(5<=5)
console.log(10==10)
console.log(10!=9)

// 10 - Valor idêntico

// o == (igualdade solta) compara os valores convertendo seus tipos antes se forem diferentes,
// enquanto o === (igualdade estrita) exige que tanto o valor quanto o tipo de dado sejam idênticos.
console.log("9" == 9)
console.log("9" === 9)
console.log(9 != '9')
console.log(9 !== '9')

// 11 - Operadores Lógicos

console.log(true && true)
console.log(true && false)
console.log(5>2 && "Jonatas" == 3)
console.log(5>2 || "Jonatas" == 3)
console.log(!true)

// 12 - Empty Values
console.log(typeof null, typeof undefined)

console.log(null == undefined) //true
console.log(null === undefined) //false, nn são o msm tipo null é object undefined é undefined

// 14 - Mudança de Tipos

console.log(5 * null) //retorna 0
console.log("10" + 1) //retorna 101, concatena
console.log("10" - 1) //retorna 9
