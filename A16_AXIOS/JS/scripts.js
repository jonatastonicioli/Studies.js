// 1 - Verificando instalação

// console.log(axios)

// 2 - Consultando uma api por mei0o de uma request axios



const getData = async () =>{

try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')

    console.log(response.data)
}catch (error) {
    console.log(error)
}
}

// getData()

const pegarDados = async() =>{

    try {

        const response = await axios.get("https://jsonplaceholder.typicode.com/users")

        console.log(response.data)

        return response
        
    } catch (error) {
        console.log(error)
    }

}
// pegarDados()

// 3 - Imprimindo os dados extraidos da API no HTML

const printingData = async () =>{
    
    const response = await pegarDados()

    const container = document.getElementById("main-container")

    response.data.forEach((user)=>{

        console.log(user.name)

        const div = document.createElement("div")

        div.style = "background-color:gray"

        const h1 = document.createElement("h1")

        const p = document.createElement("p")

        h1.textContent = user.name
        p.textContent = user.email

        container.appendChild(div)
        div.appendChild(h1)
        div.appendChild(p)
    })
}
//  printingData()

// 4 - Configurando Header da requisicao

const printandoAPI = async () =>{

    try {
        const result = await axios.get("https://jsonplaceholder.typicode.com/users",
        {
            headers:{
                "Content-type": "application/json",
                custom: "header",
                teste: "oi"
            },
        }
)
        console.log(result)

        return result
        
    } catch (error) {
        console.log(`O erro é: ${error}`)
    }
    
}

// printandoAPI()

// 5 - Post

const form = document.getElementById("myForm")
const title = document.getElementById("title")
const body = document.getElementById("body")

form.addEventListener("click", (e) =>{

    e.preventDefault();
    

    axios.post("https://jsonplaceholder.typicode.com/posts",{
        body: body.value,
        title: title.value,
        userId: 777
    })
})

// 6 - Custom instance 

const testeCustom = async ()=> {

    try{
        const result =  await postsFetch.get("users")

        console.log(result.data)

        return result

    }catch(error){
        console.log(error)
    }

}

testeCustom()



























