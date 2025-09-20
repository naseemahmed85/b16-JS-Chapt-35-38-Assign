// 1. Write a function that displays current date & time in your browser.

function showDateTime() {
    let now = new Date()

    document.writeln('Current Date and Time:' + now)
}

showDateTime()

// 2. Write a function that takes first & last name and then it greets the user using his full name.

function greetUser(firstName, lastName) {
    
    let fullName = firstName + " " + lastName;

    document.writeln('<br>')
    document.writeln('Full Name: ' + fullName )
}

greetUser('Naseem', 'Ahmed');

// 3. Write a function that adds two numbers (input by user) and returns the sum of two numbers.

function addTwoNumbers(num1, num2 ) {
    return num1 + num2
}

let firstNumbers = +prompt('Pehla Number Enter Karain:')
let secondNumbers = +prompt('Doosra Number Enter Karain:')

let sum = addTwoNumbers(firstNumbers, secondNumbers)

document.writeln('<br>')
document.writeln('Dono numbers ka sum hi: ' + sum)

// 4. Calculator:
// Write a function that takes three arguments num1, num2 & operator & compute the desired operation. Return and show the desired result in your browser.

function Calculator(num1, num2, operator) {
    let result;

    if (operator === "+") {
        result = num1 + num2
    } else if (operator === "-") {
        result = num1 - num2
    } else if (operator === "*") {
        result = num1 * num2
    } else if (operator === "/") {
        result = num1 / num2
    } else {
        result = "Invalid operator"
    }

    return result;
}

let firstNumber = +prompt('Pehla number enter karain:')
let secondNumber = +prompt('Doosra number enter karain:')
let operator = prompt('Operator number enter karain:')

let answer = Calculator(firstNumber, secondNumber, operator);

document.writeln("<br>")
document.writeln('Result: ' + answer)

// 5. Write a function that squares its argument.

function square(number) {
    return number * number;
}

let userNumber = +prompt('koi number enter Karain:')

let result1 = square(userNumber);

document.writeln('<br>')
document.writeln('Number ka square hi; ' + result1)

// 6. Write a function that computes factorial of a number.

function factorial(number) {
    let fact = 1;
    for (let i = 1; i <= number; i++) {
        fact = fact * i;
    }
    
    return fact;
}

let userNumber1 = +prompt("koi number enter karain:")

let results = factorial(userNumber1)

document.writeln("<br>")
document.writeln('Number ka Factorial hai:' + results)


// 7. Write a function that take start and end number as inputs & display counting in your browser.

function showCounting(start, end) {
    for (let i = start; i <= end; i++) {
        document.writeln(i + "<br>")        
    }
}

let startNum = +prompt('Start Number enter karain:')
let endNum = +prompt('End Number enter karain:')

document.writeln("<br>")
document.writeln(showCounting(startNum, endNum));


// 8. Write a nested function that computes hypotenuse of a right angle triangle. 
// Hypotenuse2 = Base2 + Perpendicular2

// Take base and perpendicular as inputs.
// Outer function : calculateHypotenuse()
// Inner function: calculateSquare()

function calculateHypotenuse(base, perpendicular) {
    
    function calculateSquare(number) {
        
        return number * number;
    }

    let baseSquare = calculateSquare(base)
    let perpSquare = calculateSquare(perpendicular)

    let hypotenuseSquare = baseSquare + perpSquare

    let hypotenuse = Math.sqrt(hypotenuseSquare)

    return hypotenuse;
}

let base = +prompt('Base enter karain')
let perpendicular = +prompt('perpendicular enter karain')

let result2 = calculateHypotenuse(base, perpendicular)

document.writeln("<br>")
document.writeln('triangle ka Hypoenuse hai: ' + result2)

// 9. Write a function that calculates the area of a rectangle.
// A = width * height
// Pass width and height in following manner:
// i.  Arguments as value
// ii.  Arguments as variables

function areaOfRectangle(width, height) {
    
    let area = width * height

    return area;
}

let area1 = areaOfRectangle(5, 10)

document.writeln('Area (value): ' + area1)

let w = 8;

let h = 12;

let area2 = areaOfRectangle(w, h)

document.writeln('Area (variables): ' + area2)

// 10.   Write a JavaScript function that checks whether a passed string is palindrome or not?
// A palindrome is word, phrase, or sequence that reads the same backward as forward, e.g., madam.

function isPalindrome(str) {
  // string ko chhote letters mein convert karna
    str = str.toLowerCase();

  // ulta string banani
    let reversed = str.split('').reverse().join('');

  // check karna ke dono equal hain ya nahi
    if (str === reversed) {
        return "Palindrome hai";
    } else {
        return "Palindrome nahi hai";
    }
}

// Example
document.writeln('<br>')
document.writeln(isPalindrome("madam"));   // Palindrome hai
document.writeln('<br>')
document.writeln(isPalindrome("hello"));   // Palindrome nahi hai

// 11.    Write a JavaScript function that accepts a string as a parameter and converts the first letter of each word of the string in upper case. 
// EXAMPLE STRING : 'the quick brown fox'
// EXPECTED OUTPUT : 'The Quick Brown Fox'

function capitalizeWords(str) {

        let words = str.split(' ');

        for (let i = 0; i < words.length; i++) {

        words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
    }

        return words.join(' ');
}

document.writeln("<br>")
document.writeln(capitalizeWords('the quick brown fox')); 

// 12.    Write a JavaScript function that accepts a string as a parameter and find the longest word within the string. EXAMPLE STRING : 'Web Development Tutorial' EXPECTED OUTPUT : 'Development'

function findLongerWord(str) {
    
    let word = str.split(' ')

    let longestWord = word[0]

    for (let i = 0; i < word.length; i++) {
        
        if (word[i].length > longestWord.length) {
            
            longestWord = word[i]
        }
    }

    return longestWord;
}

let result = findLongerWord('Web Development Tutorial')

document.writeln(result)

// 13.    Write a JavaScript function that accepts two arguments, a string and a letter and the function will count the number of 
// occurrences of the specified letter within the string. Sample arguments : 'JSResourceS.com', 'o'

function countOccurrences(str, letter) {
    
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        
        if (str[i] === letter) {
            
            count++;
        }
    }

    return count;
}

let result3 = countOccurrences('JSResources.com', 'o');

document.writeln('<br>')
document.writeln(result3)

// 14.    The Geometrizer
// Create 2 functions that calculate properties of a circle, using 
// the definitions here.
// Create a function called calcCircumference:
// •     Pass the radius to the function.
// •     Calculate the circumference based on the radius, and output "The circumference is NN".
// Create a function called calcArea:
// •     Pass the radius to the function.
// •     Calculate the area based on the radius, and output "The area is NN".
// Circumference of circle    =     2πr
// Area of circle 
// =     πr2


function calcCircumference(radius) {
  let circumference = 2 * Math.PI * radius;  
    document.writeln('<br>')
    document.writeln("The circumference is " + circumference);
}

function calcArea(radius) {
  let area = Math.PI * radius * radius;
    document.writeln('<br>') 
    document.writeln("The area is " + area);
}

calcCircumference(5); // The circumference is 31.41592653589793
calcArea(5);          // The area is 78.53981633974483















