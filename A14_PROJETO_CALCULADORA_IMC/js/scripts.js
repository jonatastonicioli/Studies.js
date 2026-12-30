// IMC DATA
const data = [
  {
    min: 0,
    max: 18.4,
    classification: "Menor que 18,5",
    info: "Magreza",
    obesity: "0",
  },
  {
    min: 18.5,
    max: 24.9,
    classification: "Entre 18,5 e 24,9",
    info: "Normal",
    obesity: "0",
  },
  {
    min: 25,
    max: 29.9,
    classification: "Entre 25,0 e 29,9",
    info: "Sobrepeso",
    obesity: "I",
  },
  {
    min: 30,
    max: 39.9,
    classification: "Entre 30,0 e 39,9",
    info: "Obesidade",
    obesity: "II",
  },
  {
    min: 40,
    max: 99,
    classification: "Maior que 40,0",
    info: "Obesidade grave",
    obesity: "III",
  },
];

//Selecionando os botões home
const btnCalcular = document.getElementById("calc-btn")
const btnLimpar = document.getElementById("clear-btn")

//Selecionando os inputs
const inputAltura = document.getElementById("height")
const inputPeso = document.getElementById("weight")

//Selecionando os containers
const container = document.getElementById("calc-container")
const resultContainer = document.getElementById("result-container")

console.log(container)

//Selecionando os span do container 2
const meuIMC = document.querySelector("#imc-number span")
const minhaSituacao = document.querySelector("#imc-info span")

//Selecionando o botao voltar do segundo container
const btnVoltar = document.getElementById("back-btn")

//Selecionando a tabela (são divs)
const tabela = document.querySelector("#imc-table")

console.log(meuIMC)

//Funções
function criarTabela(data){
data.forEach((item)=>{ //percorre os 5 dicionarios da lista de dicionarios
    const div = document.createElement("div") //criando uma div para cada dicionário 
   div.classList.add("table-data") //atribuindo a classe "table-data" para as div

   const classification = document.createElement("p") //criando um elemento paragrafo "p"
   classification.textContent = item.classification //colocando nesse elemento paragrafo o texto de classificação
   //do dicionario que o foreach esta
   
   const info = document.createElement("p")
   info.textContent = item.info

   const obesidade = document.createElement("p")
   obesidade.textContent = item.obesity

    div.appendChild(classification) //coloca a classificacao na div em formato de "p"
    div.appendChild(info) 
    div.appendChild(obesidade)

    tabela.appendChild(div)
})
}

console.log(tabela)

function calcularIMC(altura, peso){

    const imc = peso / (altura*altura)

    return imc.toFixed(1); //arredonda para uma casa decimal
}

const limparInputs = () =>{

    inputAltura.value= ""
    inputPeso.value= ""
    meuIMC.className = ""
    minhaSituacao.className = ""

}

const alternarConstainers = () =>{
    container.classList.toggle("hide") //esconde ou mostra o container principal
    resultContainer.classList.toggle("hide") //esconde ou mostra o container de resultado
}

//Init
criarTabela(data)

//Eventos
btnCalcular.addEventListener("click",(e)=>{

    e.preventDefault() //retira o evento padrão de recarregar pg do forms

    const altura = +inputAltura.value.replace(",", "."); //extraindo o valor da altura do textbox e trocando virgula por ponto
    const peso = +inputPeso.value.replace(",", "."); //extraindo o valor da altura do textbox e trocando virgula por ponto

    if (!altura || !peso) return

    console.log(altura)
   
    const imc = calcularIMC(altura, peso) // calculando o imc

      let info

    data.forEach((item)=>{

        const min = item.min
        const max = item.max

     
        console.log(imc)

      

        if(imc>=min && imc<=max){
           info = item.info
        }
    })

        if(!info) return

        meuIMC.textContent = imc 
        minhaSituacao.textContent = info

  switch (info) {
    case "Magreza":
      meuIMC.classList.add("low");
      minhaSituacao.classList.add("low");
      break;
    case "Normal":
      meuIMC.classList.add("good");
      minhaSituacao.classList.add("good");
      break;
    case "Sobrepeso":
      meuIMC.classList.add("low");
      minhaSituacao.classList.add("low");
      break;
    case "Obesidade":
      meuIMC.classList.add("medium");
      minhaSituacao.classList.add("medium");
      break;
    case "Obesidade grave":
      meuIMC.classList.add("high");
      minhaSituacao.classList.add("high");
      break;
  }

  alternarConstainers()

})


btnLimpar.addEventListener("click",(e)=>
{
    e.preventDefault()
    limparInputs()
})

btnVoltar.addEventListener("click", (e) =>{
    
    alternarConstainers()
    limparInputs()
})

