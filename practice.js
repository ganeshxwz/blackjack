let paraEl = document.getElementById("para-el")
let cardsEl = document.getElementById("cards-el")
let sumEl = document.getElementById("sum-el")

let firstcard = random()
let secondcard = random()
let sum = 0
let cards = []
let isalive = false
let hasjackpot = false

function startgame(){
    if (sum===0){
        sum = firstcard + secondcard
        cards.push(firstcard,secondcard)
        isalive = true
        render()
    }
}

function newcard(){
    if (isalive === true&&hasjackpot === false){
        let ncard = random()
        sum += ncard
        cards.push(ncard)
        render()
    }
}

function render(){
    if (sum < 21){
        paraEl.textContent = "do you want another card?"
    }else if (sum === 21){
        paraEl.textContent = "YOU HIT THE JACKPOT 🎇"
        hasjackpot = true

    }else if (sum > 21){
        paraEl.textContent = "oops, you're out of the game."
        isalive = false
    }

    cardsEl.textContent = "cards: "
    for (let i = 0; i<cards.length; i++){
        cardsEl.textContent += cards[i] + " +"
    }

    sumEl.textContent = "sum: " + sum
}

function random(){
    let r = Math.floor(Math.random()*9)
    return r
}