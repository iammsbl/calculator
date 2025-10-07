let num = 12345;
let reversed = 0;
let original = num;

while (num !== 0) {
  let digit = num % 10;
  reversed = reversed * 10 + digit;
  num = Math.floor(num / 10);
}

console.log(`Original number: ${original}`);
console.log(`Reversed number: ${reversed}`);