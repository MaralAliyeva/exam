function secondLargest(arr) {
  if (arr.length < 2) 
  return null;
  let enBoyuk = arr[0];
    let ikinciEnBoyuk = arr[0];
    for (let i = 1; i < arr.length; i++) {
        let element = arr[i];
        if (element > enBoyuk) {
            ikinciEnBoyuk = enBoyuk;
            enBoyuk = element;       
        }
        else if (element > ikinciEnBoyuk || enBoyuk === ikinciEnBoyuk) {
            if (element !== enBoyuk) {
                ikinciEnBoyuk = element;
            }
        }
    }

    return ikinciEnBoyuk;
  }
  console.log(secondLargest([5, 1, 8, 10, 7]));