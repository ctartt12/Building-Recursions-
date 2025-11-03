# Building Recursions — Reverse a String

This repository contains a short exercise to practice writing a recursive function in JavaScript that reverses a string.

## Goal
Write a function named `reverseString` that takes a string as input and returns the string reversed using recursion.

## Requirements
- If the string has length 0 or 1, return the string as-is (base case).
- Otherwise, return the last character concatenated with the result of `reverseString` called on the substring that excludes the last character (recursive step).

## Example
```js
reverseString("hello"); // "olleh"
reverseString("recursion"); // "noisrucer"
reverseString("a"); // "a"
reverseString(""); // ""
```

## Sample Implementation
Below is a small example implementation you can place in `recursions.js` or run in Node.js.

```js
function reverseString(str) {
  // Base case: empty string or single character
  if (str.length <= 1) return str;
  // Recursive case: take last char + reverse of the rest
  return str[str.length - 1] + reverseString(str.slice(0, -1));
}

// Quick manual tests
console.log(reverseString("hello")); // olleh
console.log(reverseString("recursion")); // noisrucer
console.log(reverseString("a")); // a
console.log(reverseString("")); //
```

## How to run
1. Make sure you have Node.js installed.
2. Save the sample implementation in `recursions.js` (or run it directly in a REPL).
3. From the repository root, run:

```bash
node recursions.js
```

## Notes and tips
- This exercise purposely practices a simple recursion pattern: processing a string one character at a time and combining results on the unwinding phase of recursion.
- Consider edge cases such as empty strings and very large inputs (which may cause deep recursion and stack overflow in JavaScript).

## License
Public domain / no license specified.
