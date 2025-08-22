let colors = ["red", "blue", "green", "yellow", "pink"];

// Extract elements from index 1 to 3 (3 not included)
let someColors = colors.slice(1, 3);

console.log(someColors); // ["blue", "green"]

//  Explanation:

//  1. slice() extracts a part of an array and returns it as a new array.
//  2. Does not change the original array.
//  3. array.slice(start, end)
//  4. start → index to start copying 
//  5. end → index to stop copying  -1
