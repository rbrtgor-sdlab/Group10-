const numbers = [1, 2, 3, 4, 5, 10, 11, 12, 13, 14, 15, 20, 21, 22];
const dieselPrice = "KSh 196.63";

// Helper function to check for prime numbers
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

// Loop through the array and apply logic
for (let i = 0; i < numbers.length; i++) {
  let currentNum = numbers[i];

  if (isPrime(currentNum)) {
    console.log(currentNum);
  } else if (!isPrime(currentNum)) {
    console.log(dieselPrice);
  }
}
