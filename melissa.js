function genarateRandomArray(length = 13, max = 100) {
  return Array.from({ length }, () => Math.floor(Math.random() * max + 1));
}
const randomNumbers = genarateRandomArray(13, 100);
console.log(randomNumbers);

//Functions to generate even numbers from the random array
const numbers = [38, 78, 21, 38, 36, 72, 100, 74, 92, 3, 39, 62, 44];
const evenNumbers = [];
const oddNumbers = [];
for (let i = 0; i < numbers.length; i++) {
  const currentNumber = numbers[i];
  if (currentNumber % 2 === 0) {
    evenNumbers.push(currentNumber);
  } else {
    oddNumbers.push(currentNumber);
  }
}
console.log("Even Numbers:");
console.log(evenNumbers);
console.log("Odd Numbres:");
console.log(oddNumbers);
