let ages = [18, 18, 30, 18];
let total = 0;
for (let i = 0; i < ages.length; i++) {
  total = total + ages[i];
}
console.log("Total Age:", total);
let averageAge = total / ages.length;
console.log("Average Age", averageAge);
