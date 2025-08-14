let apples: number = 5;
let speed: string = "fast";
let hasName: boolean = true;

let nothingMuch: null = null;
let nothing: undefined = undefined;

//bult in objects
let now: Date = new Date();

//Array
let colors: string[] = ["red", "green", "blue"];
let myNumbers: number[] = [1, 2, 3, 4, 5];
let truth: boolean[] = [true, false, true];

//Classes
class Car {}
let car: Car = new Car();

//Object literal
let point: { x: number; y: number } = {
  x: 10,
  y: 20,
};

//Function
//we define types in such a way that what function will accept and what it will return
//when function doesn't return anything
const logNumber: (i: number) => void = (i: number) => {
  console.log(i);
};

//When to use annotations
// 1) Function that returns the 'any' type
const json = '{"x":10,"y":20}';
const coordinates: { x: number; y: number } = JSON.parse(json); //here JSON.parse returns 'any' type so coordinates variable will be of 'any' type. coordinates variable can take any type of value just because of 'any'
console.log(coordinates);

// NOTE:
// 1. any(type): A type, just as 'string' or 'boolean'
// 2. Means TS has no idea what this is - can't check for correct property references
// 3. Avoid variables with 'any' at all costs

// 2) When we declare a variable on one line and initialize it later
let words = ["red", "green", "blue"];
let foundWords: boolean;

for (let i = 0; i < words.length; i++) {
  if (words[i] === "green") {
    foundWords = true;
  }
}

// 3) Variable whose type cannot be inferred correctly or more than one type
let numbers = [-10, -1, 12];
let numberAboveZero: boolean | number = false;
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 0) {
    numberAboveZero = numbers[i];
  }
}
