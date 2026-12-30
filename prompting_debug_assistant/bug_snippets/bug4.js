#!/usr/bin/node

//Display all numbers in an array

const numbers = [10,20,30,40,50];

function displayNumbers(){
    console.log("Displaying numbers: ");
    for(let i=0; i<= numbers.length; i++)
   {
    console.log("Number:", numbers[i]);
   }
  console.log("Display completed");
}

displayNumbers();
