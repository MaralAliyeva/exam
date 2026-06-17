function isAnagram(str1, str2) {
  let anagram1 = str1.split("").sort().join("");
  let anagram2 = str2.split("").sort().join("");
  return anagram1 === anagram2;
}

console.log(isAnagram("listen", "silent"));
console.log(isAnagram("Good", "bye"));
