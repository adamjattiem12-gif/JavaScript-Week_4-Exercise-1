function multiply(a, b, c) {
  return a*b*c
}

const convertToSeconds = function(minutes) {
  return minutes * 60
}

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;

}

function reverseString(str) {
    return str.split('').reverse().join('');

}

function countVowels(str) {
    const vowels = 'aeiouAEIOU';
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    if (num === 2) {
        return true;
    }
    if (num % 2 === 0) {
        return false;
    }
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

// Test cases for isPrime
console.log(isPrime(2));    // true
console.log(isPrime(17));   // true
console.log(isPrime(4));    // false
console.log(isPrime(1));    // false

