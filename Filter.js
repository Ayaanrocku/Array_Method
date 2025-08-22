let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter(e => e % 2 === 0);

console.log(evenNumbers); // [2, 4]

// Explanation:
//  1. filter() : checks every element, and keeps only those that 
//                match the condition.
//  2. It does not change the original array.
//  3. filter() : element → the current item in the array ( required)
//                Takes an Arrow Function.