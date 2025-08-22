let numbers = [1, 2, 3, 4];
let doubled = numbers.map(e => e * 2);

console.log(doubled);    // [2, 4, 6, 8]
console.log(numbers);    // [1, 2, 3, 4] → original array is not changed

// Explanation:
//  1. map() → runs the callback on each element and creates a 
//             new array with the returned values.
//  2. It does not change the original array.
//  3. map() works on every element of the array.