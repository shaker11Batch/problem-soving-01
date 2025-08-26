const reverse_latter = (str) => {
    const reverse = str.split('').reverse().join('')
    return reverse
}

// console.log(reverse_latter('hello'))


const vowelCount = (latters) => {
    const vowel = 'aeiou'
    let count = 0
    for (let i = 0; i < latters.length; i++) {
        let char = latters[i].toLowerCase()

        if (vowel.includes(char)) {
            count++
        }
    }
    return count
}

// console.log(vowelCount('programming'))

const isPalindrome = str => {

    const reverse = str.split('').reverse().join('')
    return str === reverse
}
console.log(isPalindrome('Madam')
)

const findMax = (numbers) => {
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
};

const arr = [5, 1, 9, 31, 10]
console.log(findMax(arr));


const removeDuplicates = (arr) => {
    let uniqueArr = [];
    for (let i = 0; i < arr.length; i++) {
        console.log(arr)
        if (!uniqueArr.includes(arr[i])) {
            uniqueArr.push(arr[i]);
        }
    }
    return uniqueArr;
};

// console.log(removeDuplicates([1, 2, 2, 3, 4, 4]));


const eventNumber = num => {
    let number = 0
    for (let i = 0; i < num.length; i++) {
        console.log(num)
        number = number + num[i]
    }
    return number
}
// console.log(eventNumber([1, 2, 3]))


const findEvenNumbers = (arr) => {
    let evenNumbers = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            evenNumbers.push(arr[i]);
        }
    }
    return evenNumbers;
};

// console.log(findEvenNumbers([1, 2, 3, 4, 5,100, 6]));




function factorial(n) {
  var result = 1;
  for (var i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}


console.log(factorial(4));
