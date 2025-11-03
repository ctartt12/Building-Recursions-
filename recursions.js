function reverseString(str) {
    // Base case: empty string or single character
    if (typeof str !== 'string') return '';
    if (str.length <= 1) return str;
    // Recursive case: last character + reverse of the rest
    return str[str.length - 1] + reverseString(str.slice(0, -1));
}
console.log(reverseString('sway'));
console.log(reverseString('launchcode'));
console.log(reverseString('recursion'));

