// Problem-1
function reverse(inp) {
    return inp.split('').reverse().join('')
}
let a=reverse("hello")
console.log("Problem-1 sol:",a)

// Problem 2



function countVowels(str) {
  let vowels = 'aeiouAEIOU';
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)){ count++};
  }
  return count;
}
console.log("Problem 2:", countVowels("programming")); 

// Problem-3
function isPalindrome(inp) {
    let rev=inp.split('').reverse().join('')
    return rev===inp
}
console.log("Problem 3 (madam):", isPalindrome("madam")); 
console.log("Problem 3 (hello):", isPalindrome("hello")); 

// problem-4 
function maximum(arr) {
  return Math.max(...arr);
}
console.log("Problem 4:", maximum([5, 1, 9, 3]));

// prblm-5
function removeDuplicates(arr) {
    const unique = [];
    for (const num of arr) {
        if (!unique.includes(num)) {
            unique.push(num);
        }
    }
    return unique;
}
console.log("Problem 5:", removeDuplicates([1, 2, 2, 3, 4, 4]));

// prblem-6
function sumArray(arr) {
    let sum=0;

for (const element of arr) {
    let total= sum+element;
    sum=total;
} return sum;
}
console.log("Problem 6:", sumArray([1, 2, 3, 4])); 

// prb-7
function findEvenNumbers(arr) {
  return arr.filter(num => num % 2 === 0);
}
console.log("Problem 7:", findEvenNumbers([1, 2, 3, 4, 5, 6])); 
// prb-8
function capitalizeWords(str) {
  return str.split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
}
console.log("Problem 8:", capitalizeWords("hello world")); 

// prbm-9

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}
console.log("Problem 9:", factorial(5));

// prblm-10
function pingPong() {
  let result = [];
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("PingPong");
    } else if (i % 3 === 0) {
      result.push("Ping");
    } else if (i % 5 === 0) {
      result.push("Pong");
    } else {
      result.push(i);
    }
  }
  return result;
}
console.log("Problem 10:", pingPong());