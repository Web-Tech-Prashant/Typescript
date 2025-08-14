// Type annotations for functions: Code we add to tell TS what type of arguments a function will receive and what type of values it will return
// Type inference for functions: TS tries to figure out what type of value a function will return

// Examples
const add = (a: number, b: number): number => {
  return a + b;
};

function divide(a: number, b: number): number {
  return a / b;
}

const multiply = function (a: number, b: number): number {
  return a * b;
};

// Void and Never
const logger = (message: string): void => {
  console.log(message);
};

// Exception - whenever we are dealing with throwing an error msg that doesn't return anything in that case we can define 'never' type
const throwError = (message: string): never => {
  throw new Error(message);
};

// Here we are handling message condition and returning message accordingly so we must define type like string or whatever based on logic
const throwErrorMessage = (message: string): string => {
  if (!message) {
    throw new Error(message);
  }
  return message;
};

const todaysWeather = {
  date: new Date(),
  weather: "sunny",
};

// Destructuring with Annotations

// 1. Without destructuring
const logWeather = (forecast: { date: Date; weather: string }) => {
  console.log(forecast.date);
  console.log(forecast.weather);
};
logWeather(todaysWeather);

// 2. with destructuring
const checkWeather = ({ date, weather }: { date: Date; weather: string }) => {
  console.log(date);
  console.log(weather);
};
checkWeather(todaysWeather);
