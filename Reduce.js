let numbers = [1, 2, 3, 4, 5];

// Sum all numbers
let sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);              // => 0 is assigned as the Accumulator.

console.log(sum); // 15

//  Explantion:
//  1. Combines all elements of an array into one single value 
//  2. Reduce() takes a function with two main parameters:
//    -  accumulator → stores the result so far
//    -  currentValue → the current element in the array

//  3. You can give a starting value for the accumulator. If not given, 
//     the first element of the array is used.
//  4. does not modify the original array.