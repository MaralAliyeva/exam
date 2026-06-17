function flattenArray(arr) {
    return arr.toString().split(",").map(Number);
}

console.log(flattenArray([1, [2, [3, 4], 5]]));