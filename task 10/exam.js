function missingNumber(arr) {
    let sonReqem = arr.length + 1;
for (let i = 1; i <= sonReqem; i++) {
    if (arr.indexOf(i) === -1) {
        return i;
    }
}
}

    console.log(missingNumber([1, 2, 3, 5]))