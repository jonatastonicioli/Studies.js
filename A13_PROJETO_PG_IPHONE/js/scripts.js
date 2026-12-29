const buttons = document.querySelectorAll("#image-picker li")
const img = document.querySelector("#product-image")
console.log(buttons)
console.log(img)

buttons[0].addEventListener("click",(e)=>{

    buttons.forEach((btn)=>{
        btn.querySelector(".color").classList.remove("selected")
    })

    e.target.querySelector(".color").classList.add("selected")

    img.classList.add("changing")
    
    setTimeout(()=>{
        img.classList.remove("changing")
    },200)

    img.src = "assets/iphone_green.jpg"
})

buttons[1].addEventListener("click",(e)=>{

     buttons.forEach((btn)=>{
        btn.querySelector(".color").classList.remove("selected")
    })

    e.target.querySelector(".color").classList.add("selected")
    

    img.classList.add("changing")

    setTimeout(()=>{
        img.classList.remove("changing")
    },200)

    img.src = "assets/iphone_silver.jpg"
})

buttons[2].addEventListener("click",(e)=>{

     buttons.forEach((btn)=>{
        btn.querySelector(".color").classList.remove("selected")
    })

    e.target.querySelector(".color").classList.add("selected")

    img.classList.add("changing")

    setTimeout(()=>{
        img.classList.remove("changing")
    },200)

    img.src = "assets/iphone_golden.jpg"
})

buttons[3].addEventListener("click",(e)=>{

     buttons.forEach((btn)=>{
        btn.querySelector(".color").classList.remove("selected")
    })

    e.target.querySelector(".color").classList.add("selected")

    img.classList.add("changing")

    setTimeout(()=>{
        img.classList.remove("changing")
    },200)

    img.src = "assets/iphone_grafite.jpg"

})

buttons[4].addEventListener("click",(e)=>{

     buttons.forEach((btn)=>{
        btn.querySelector(".color").classList.remove("selected")
    })

    e.target.querySelector(".color").classList.add("selected")
 
    img.classList.add("changing")

    setTimeout(()=>{
        img.classList.remove("changing")
    },200)

    img.src = "assets/iphone_blue.jpg"

})