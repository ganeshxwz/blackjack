let paraEl = document.getElementById("para-el")
let cardsEl = document.getElementById("cards-el")
let sumEl = document.getElementById("sum-el")

let count = 0 ;
let firstcard = random()
let secondcard = random()
let sum = 0;
let cards = []
let isalive = false
let hasjackpot = false

function startgame(){
    if (sum ===0){
   isalive = true
   cards.push(firstcard,secondcard)
    sum = firstcard + secondcard
    render()
    }
}

function newcard(){
    if(isalive === true){
 let ncard = random()
 cards.push(ncard)
 sum += ncard
 render()
 }
}

function render(){
    if (sum < 21){
        paraEl.textContent = "draw another card?"
        
    }else if (sum === 21){
        hasjackpot = true
        isalive = false
        paraEl.textContent = "you hit the jackpot 🥳"
        
    }else if (sum > 21){
        paraEl.textContent = "you're out of the game"
        isalive = false
    }
    
    cardsEl.textContent = "cards: "
    for (let i = 0; i<cards.length; i++){
        cardsEl.textContent +=   cards[i] + " + "
        
    }
    
    // cardsEl.textContent =  "cards: " + cards + " + " 
        sumEl.textContent = "sum: " + sum
  
    
}

function random(){
    let r = Math.floor(Math.random()*9) + 1
    return r
}

