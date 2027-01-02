const images = document.querySelectorAll("img")
console.log(images)

const observer = new IntersectionObserver((entries, observer) =>{
    entries.forEach(entry =>{ //percorrendo as imagens

        if(!entry.isIntersecting) return //"Se o elemento NÃO estiver intersectando (visível na área observada), interrompa a execução desta iteração."

        const image = entry.target

        image.src = image.src.replace("&w=10", "&w=1000")

        observer.unobserve(image)

    })
}, {})

images.forEach((image)=>{

    observer.observe(image)
    

})