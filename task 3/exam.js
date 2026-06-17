function ispalindrome(str) {
  const reversed = str.split("").reverse().join("");
  return str === reversed;
}

console.log(ispalindrome("racecar"));
console.log(ispalindrome("hello"));