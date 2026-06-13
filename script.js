//1
let friends = ["Mango","Poly","Kiwi","Ajax"];
let string = "";
for(let i = 0; i < friends.length; i++){
    string = string+friends[i] 
    if (i < friends.length - 1) {
        string = string + ", ";
    }
} console.log(`${string}.`)

console.log(friends.join(", "))

//2
let cards = [
    'Card-1',
    'Card-2',
    'Card-3',
    'Card-4',
    'Card-5'
];


//3
const cardToRemove = 'Card-3'

const indexCard3 = cards.indexOf(cardToRemove);
console.log(indexCard3)

let card3 = cards.splice(indexCard3,1)
console.log(cards)

//3
const cardToInsert = 'Card-6'

const pushNewCard = cards.splice(3,0, cardToInsert)
console.log(cards)

//4
const cardToUpdate = 'Card-4'
let indexCard4 = cards.indexOf(cardToUpdate)
console.log(indexCard4)
let updateCard = cards.splice(indexCard4,1,'Карточка-3')
console.log(cards)
