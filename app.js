let city = prompt("Enter your city name:");

if (city.toLowerCase() === "karachi") {
    console.log("Welcome to city of lights");
}
else{"adroadcountry";}
let gender = prompt("Enter your gender (male/female):");

if (gender.toLowerCase() === "male") {
    console.log("Good Morning Sir");
} else if (gender.toLowerCase() === "female") {
    console.log("Good Morning Ma’am");
}
let color = prompt("Enter traffic signal color (Red/Yellow/Green):");

if (color.toLowerCase() === "red") {
    console.log("Must Stop");
} else if (color.toLowerCase() === "yellow") {
    console.log("Ready to move");
} else if (color.toLowerCase() === "green") {
    console.log("Move now");
}
let number = Number(prompt("Enter a number:"));

if (number % 2 === 0) {
    console.log("Even number");
} else {
    console.log("Odd number");
}
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let op = prompt("Enter operation (+, -, *, /, %):");

let result;

if (op === "+") {
    result = num1 + num2;
} else if (op === "-") {
    result = num1 - num2;
} else if (op === "*") {
    result = num1 * num2;
} else if (op === "/") {
    result = num1 / num2;
} else if (op === "%") {
    result = num1 % num2;
} else {
    result = "Invalid operation";
}

console.log("Result:", result);
