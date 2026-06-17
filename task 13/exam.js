function arrayIntersection(arr1, arr2) {
   return arr1.filter(element => arr2.includes(element));
}

console.log(arrayIntersection([1, 2, 3, 4], [3, 4, 5, 6]));