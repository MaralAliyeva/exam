function rotateArray(arr, k) {
   for (let i = 0; i < k; i++) {
    let son = arr.pop();
    arr.unshift(son);
   }
   return arr;
}
console.log(rotateArray([1, 2, 3, 4, 5], 2));