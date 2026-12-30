## Bug 1 -bug1.py 

**Intended Behavior:** 
The program should ask the user for their age and determine whether they are an adult or under 18. 

**Issue Type:** 
Syntax Error 

**Root Cause:** 
Missing colons (:) after the if and else statements. 

**Expected Behavior:** 
The program should accept an age and display the correct age category.

## Bug 2 -bug2.py

**Intended Behavior:**
The program should calculate a 10% discount for purchases above 100.

**Issue Type:**
Logical Error

**Root Cause:**
The discount is added to the original price instead of being subtracted.

**Expected Behavior:**
The final price is should be lower than the original price when a discount is applied.


## Bug 3 -bug3.js

**Intended Behavior:**
The program should access a fruit from the array and convert its name to uppercase.

**Issue Type:**
Runtime Error

**Root Cause:**
The program accesses an array index that does not exist and calls toUpperCase() on undefined.

**Expected Behavior:**
The program should safely access an existing array element and display ist name in uppercase.

## Bug 4 -bug4.js

**Intended Behavior:**
The program should display all numbbers stored in the array.

**Issue Type:**
Off-by-one Error

**Root Cause:**
The loop conditions uses <= instead of <, causing the program to access one extra array index.

**Expected Behavior:**
The program should display exactly five numbers without accessing an undefined array element.

## Bug 5 -bug5.c

**Intended Behavior:**
The program should calculate the avarge of all numbers in an array.

**Issue Type:**
Data Type Misuse

**Root Cause:**
The avarage variable uses int intead of double, causing the decimal part of the result to be lost.

**Expected Behavior:**
The program should display the accurate avarage, including decimal value.