let fruits = ["apple", "banana", "orange", "mango"];

// Remove 2 elements starting from index 1
let removed = fruits.splice(1, 2);

console.log(fruits);  // ["apple", "mango"] → original array changed
console.log(removed); // ["banana", "orange"] → elements that were removed

//  Explanation:

//  1. Changes the original array → it can remove, add, or replace elements.
//  Syntax: array.splice(start, deleteCount, item1, item2, …)
//      - start → where to start changing
//      - deleteCount → how many items to remove
//      - item1, item2… → new items to add (optional)

//  2. Removes elements → returns an array of removed items
//  3. Adds elements → inserts new items at the start position
//  4. Can remove and add at the same time
