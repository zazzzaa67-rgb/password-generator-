let upperCases = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
let lowerCases = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
let marks = [".", ",", "!", "?", ":", ";","'", "\"", "`","(", ")", "[", "]", "{", "}","-", "_", "/", "\\", "|","@", "#", "$", "%", "&", "*", "+", "=","<", ">"]
let inputEl = document.querySelector(".inputs")
let result = document.querySelector(".ThePassword")
let lowerBtn = document.querySelector("#lowerBtn")
let upperBtn = document.querySelector("#upperBtn")
let marksBtn = document.querySelector("#marksBtn")

let lowerOn = true
let upperOn = true
let marksOn = true
lowerBtn.addEventListener("click", function(){
    lowerOn = !lowerOn
    lowerBtn.style.backgroundColor = lowerOn ? "green" : "gray"
})

upperBtn.addEventListener("click", function(){
    upperOn = !upperOn
    upperBtn.style.backgroundColor = upperOn ? "green" : "gray"
})

marksBtn.addEventListener("click", function(){
    marksOn = !marksOn
    marksBtn.style.backgroundColor = marksOn ? "green" : "gray"
})

function thePassword(){
    let allCharacters = []

    let length = Number(inputEl.value)

    if (length < 6  || length > 16 ){
        result.textContent = "Choose the number between 6 and 16"
        return
    }

    if(lowerOn) allCharacters = allCharacters.concat(lowerCases)
    if(upperOn) allCharacters = allCharacters.concat(upperCases)
    if(marksOn) allCharacters = allCharacters.concat(marks)

    if(allCharacters.length === 0){
        result.textContent = "Choose at least one option!"
        return
    }

    let password = ""

    for(let i = 0 ; i < length ; i++){
        let randomIndex = Math.floor(Math.random() * allCharacters.length)
        password += allCharacters[randomIndex]
    }

    result.textContent = "This is your password: " + password
}

