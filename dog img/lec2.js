let ranDomDog = "https://dog.ceo/api/breeds/image/random";
let button = document.querySelector("button");
let img = document.querySelector("img")

async function getImg (){
    try{
        let callimg = await fetch(ranDomDog)
        let getcallimg = await callimg.json()
        return getcallimg.message;
    }
    catch{
        console.log("error");
    }
}

button.addEventListener("click" , async ()=>{
    let link = await getImg();
    img.setAttribute("src" ,link)
})  