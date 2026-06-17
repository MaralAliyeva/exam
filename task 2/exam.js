function firstDuplicate(arr) {
    let yaddas = {};
    for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        if (yaddas[element] !== undefined) {
            return element;
        }
        yaddas[element] = true;
    }

    return null;
}

console.log(firstDuplicate([1, 2, 3, 4, 2]));