#!/usr/bin/node
//Access an element from an array
 
const fruit = [apple,banana,orange]
const prices = [2,3,4]

function showFruit(){
    console.log("Available fruits:")
    
    for(let i=o; i<fruit.length; i++){
        console.log(fruit[i], "Price:", prices[i])
    }


console.log("Selected fruit:");

let selectedFruit = fruit[4];
console.log(selectedFruit.toUpperCase());

}
showFruit();