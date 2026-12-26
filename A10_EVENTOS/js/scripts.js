// 1 - Adicionando Eventos

const btn = document.getElementById("myButton")

console.log(btn)

btn.addEventListener("click", function(){

    console.log("Clicou aqui")
})

// 2 - Removendo eventos

const scdButton = document.getElementById("secondButton")

const meuEvento = () =>{
    console.log("Executando evento")
}

scdButton.addEventListener("click", meuEvento)

const trdButton = document.getElementById("thirdButton")

trdButton.addEventListener("click", () =>{
    console.log("Evento removido!")
    scdButton.removeEventListener("click", meuEvento)
})

// 3 - Argumento do evento, todo evento tem um argumento especial que contém informações do mesmo

const title = document.getElementById("myTitle")

title.addEventListener("click", (event) =>{
    console.log("Você clicou no título!")
    console.log(event)
    console.log(event.target)
    console.log(event.pointerType)
    console.log(event.offsetX)
})

// 4 - Propagação de eventos

const divContainer = document.getElementById("myDiv")
const myButton1 = document.getElementById("div-btn")

divContainer.addEventListener("click", ()=>{
    console.log("Evento 1")
})

myButton1.addEventListener("click", (e) =>{
    e.stopPropagation();
    console.log("Evento 2")
})

// 5 - Removendo Evento Padrão

meuA = document.querySelector("a")

meuA.addEventListener("click", (e)=>{
    
    e.preventDefault();

    console.log("Não alterou a página")
})

// 6 - Eventos de Tecla

document.addEventListener("keyup", (e) =>{
    console.log(`A seguinte tecla foi solta: ${e.key}`)
})

document.addEventListener("keydown", (e) =>{
    console.log(`A seguinte telca foi pressionada: ${e.key}`)
})

// 7 - Eventos de Mouse

const mouse = document.getElementById("mouse")

mouse.addEventListener("mouseup", ()=>{
    console.log("Executou quando soltou o click")
})

mouse.addEventListener("mousedown", ()=>{
    console.log("Executou quando pressionou o botão")
})

mouse.addEventListener("dblclick", ()=>{
    console.log("Executou com double click")
})

// 8 - Movimentos do Mouse

document.addEventListener("mousemove", (e) =>{
    //console.log(`A posição x é: ${e.x}`)
    //console.log(`A posição y é: ${e.y}`)
})

//9 - Movimento de Scroll

window.addEventListener("scroll", ()=>{ // aqui é window e nao document pois analisa a janela e nao o ducmen to
    if(pageYOffset >200){
        console.log("passamos de 200px")
    }
})

// 10 - Evento focus/blur, entrar ou sair de um elemento

const input = document.getElementById("myInput")

input.addEventListener("focus", (e)=>{
    console.log("Entrou no input")
})

input.addEventListener("blur", ()=>{
    console.log("Saiu do input")
})

//11 - Load e unload eventos de entrar e sair da pagina

window.addEventListener("load", () =>{
    console.log("Você entrou na página!!!")
})

window.addEventListener("beforeunload", (e)=>{ //para confirmar o usuario de sair da pagina
    e.preventDefault();
    
})

// 12 - Debounce para controlar a frequência com que uma função é executada.