let quotesApi = "https://v2.jokeapi.dev/joke/Any?type=single&safe-mode";
let randomjokeApi = "https://v2.jokeapi.dev/joke/Any?type=single&safe-mode";
let dictionaryApi = `https://api.dictionaryapi.dev/api/v2/entries/en/`;
let randomcatApi = "https://catfact.ninja/fact/";

// Quotes Api
let btnQ = document.querySelector(".btn1");
let quotesP = document.querySelector(".quotesP");
btnQ.addEventListener("click", async function () {
    let res=await quotesApifunc();
    quotesP.innerText=res;
});
async function quotesApifunc() {
    try {
        let res = await fetch(quotesApi);
        let data = await res.json();
        return data.joke;
    } catch (err) {
        console.log("Error fetching quote", err);
    }
}

// Random Joke api
let btnR=document.querySelector(".btn2");
let randombodyP=document.querySelector(".randomBodyP");
btnR.addEventListener("click",async function(){
    let res=await randomjokeApiFunc();
    randombodyP.innerText=res;
});
async function randomjokeApiFunc(){
    try{
        let res=await axios.get(randomjokeApi);
        return res.data.joke;
    }
    catch(err){
        console.log("error",err);
    }
}
// Dictionary API
let dicInput=document.querySelector(".dictionaryinput");
let dicButton=document.querySelector(".dictionaryButton");
let dicP=document.querySelector(".dicP");
dicButton.addEventListener("click",async function(e){
    let dicValue=dicInput.value.trim();
    let res=await dictionaryApiFunc(dicValue);
    dicP.innerText=res;
})
async function dictionaryApiFunc(word){
    let res=await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    let data=await res.json();
    return data[0].meanings[0].definitions[0].definition;
}
dicInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        dicButton.click();
    }
});




// CATFACT API
let btnC=document.querySelector(".catfactButton");
let catfactP=document.querySelector(".catfactP");
btnC.addEventListener("click",async function(){
    let res=await catfactApi();
    catfactP.innerText=res;
})  
async function catfactApi(){
    try{
        let res=await axios.get(randomcatApi);
        return res.data.fact;

    }
    catch(err){
        console.log("Error",err);
    }
}
