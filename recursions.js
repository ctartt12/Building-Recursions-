/*function reverseString(str) {
    // Base case: empty string or single character
    if (typeof str !== 'string') return '';
    if (str.length <= 1) return str;
    // Recursive case: last character + reverse of the rest
    return str[str.length - 1] + reverseString(str.slice(0, -1));
}
console.log(reverseString('sway'));
console.log(reverseString('launchcode'));
console.log(reverseString('recursion'));
*/


let str = 'hello my name is sway';

function reverseStr(str) {
    if (str.length <= 0) {
    return str; 
}

   let lastLetter = str[str.length - 1]; // Grabs the last letter
    let restOfStr = str.slice(0, -1);     // Cuts off the last letter

    // Read this line: "Take the last letter and glue it to a new copy of this function"
    return lastLetter + reverseStr(restOfStr); 
}

console.log(reverseStr(str));
