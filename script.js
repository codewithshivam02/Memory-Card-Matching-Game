const fruits = [
"🍌","🍌",
"🍓","🍓",
"🥝","🥝",
"🍎","🍎",
"🍇","🍇",
"🍍","🍍"
];

fruits.sort(() => 0.5 - Math.random());

const board = document.getElementById("board");

let firstCard = null;
let secondCard = null;
let lock = false;

fruits.forEach(fruit => {

let card = document.createElement("div");
card.classList.add("card");
card.dataset.fruit = fruit;

card.innerHTML = "?";

board.appendChild(card);

card.addEventListener("click", () => {

if(lock || card.classList.contains("flipped")) return;

card.innerHTML = fruit;
card.classList.add("flipped");

if(!firstCard){
firstCard = card;
}else{

secondCard = card;
lock = true;

if(firstCard.dataset.fruit === secondCard.dataset.fruit){

firstCard = null;
secondCard = null;
lock = false;

}else{

setTimeout(() => {

firstCard.innerHTML = "?";
secondCard.innerHTML = "?";

firstCard.classList.remove("flipped");
secondCard.classList.remove("flipped");

firstCard = null;
secondCard = null;
lock = false;

},1000);

}

}

});

});