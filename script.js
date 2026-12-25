let chooseLanguage = document.querySelector(".select")
let languageOptions = document.querySelector(".options")
let english = document.querySelector(".english")
let french = document.querySelector(".french")
let spanish = document.querySelector(".spanish")
let japanese = document.querySelector(".japanese")

chooseLanguage.addEventListener("click", () => {
    if(languageOptions.style.visibility === "hidden"){
        languageOptions.style.visibility = "visible"
    }else{
        languageOptions.style.visibility = "hidden"
    }
})
let showLanguge = (language, word) => {
    language.addEventListener("click", () => {
        languageOptions.style.visibility = "hidden"
        chooseLanguage.innerText = `${word.toUpperCase()}`
    })
}
showLanguge(english, "english")
showLanguge(french, "french")
showLanguge(spanish, "spanish")
showLanguge(japanese, "japanese")