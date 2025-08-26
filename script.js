const reverseWord = (str) => {
    let rev = "";
    for (let i = str.length - 1; i >= 0; i--) {
        rev += str[i]
    }
    return rev
}

console.log(reverseWord("hello"))
const reverse = (str) => {
    return str.split("").reverse().join("")
}
//
// console.log(reverse("hello"))


const isPalindrome = (str) => {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i]
    }
    return reversed === str
}
console.log(isPalindrome(""))


const voleCount = (str) => {
    const vowel = "aeiou";
    let count = 0
    for (let i = 0; i < str.length; i++) {
        if (vowel.includes(str[i])) {
            count++
        }
    }
    return count
}
// console.log(voleCount("amr sonir "))


const findMax = (arr) => {
    let min = arr[0]
    let max = arr[0]
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i]
        }
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return { max: max, min: min }
}
// console.log(findMax([5, 10, 5]))

function sumOfNumber(arr) {
    let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i]
    }
    return sum
}
console.log(sumOfNumber([5, 10, 5]))


const sum = (n, b) => {
    return n + b
}
// console.log(sum(10,15))


const getReverse = (str) => {
    let reverse = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reverse = reverse + str[i]
    }
    return reverse === str
}
console.log(getReverse("madam"))

const findV = (str) => {
    const voul = "aeiou"
    let count = 0
    for (let i = 0; i < str.length; i++) {
        if (voul.includes(str[i])) {
            count++
        }
    }
    return count
}

console.log(findV("madam"))


const findM = (arr) => {
    let max = arr[0]
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i]
        }
    }
    return max
}

console.log(findM([1, 5, 6, 2]))


const oddAndEven = (num) => {
    if (num % 2 === 0) {
        return true
    }
    else {
        return false
    }
}

console.log(oddAndEven(11
))

const larger = (a, b, c) => {
    if (a > b && a > c) {
        return a
    }
    else if (b > c && b > a) {
        return b
    }
    else {
        return c
    }

}

const num = 1
const num2 = 12
const num3 = 10
// console.log(larger(num, num2, num3))


// Problem 5: Remove Duplicates from an Array (Raw JS)
function removeDuplicates(arr) {
    let unique = []
    for (let i = 0; i < arr.length; i++) {
        if (!unique.includes(arr[i])) {
            unique.push(arr[i])
        }
    }
    return unique
}

// Example
console.log(removeDuplicates([2, 25, 5, 25])); // [1, 2, 3, 4]



// Problem 6: Sum of All Numbers in an Array
function sumArray(arr) {

    let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i]
    }
    return sum
}

console.log(sumArray([2, 25, 5, 25]));


const findEven = (arr) => {
    let evens = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 1) {
            evens.push(arr[i])
        }
    }
    return evens
}

console.log(findEven([5, 6, 8, 2]))


function capitalizeWords(str) {

    let word = str.split(" ")
    for (let i = 0; i < word.length; i++) {
        word[i] = word[i][0].toUpperCase() + word[i].slice(1)
    }
    return word.join(" ")
}


console.log(capitalizeWords("hello world"))

function factorial(n) {
    let fact = 1;
    for (let i = 1; i < n; i++) {
        fact *= i;
    }
    return fact;
}
console.log(factorial(5)); // 120


const reverseA = str => {
    let reverse = ""
    for (let i = str.length - 1; i >= 0; i--) {
        reverse += str[i]
    }
    return str === reverse
}
console.log(reverseA("madam"))

const isPalindromee = (str) => {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i]
    }
    return reversed === str
}
console.log(isPalindromee("madam"))
