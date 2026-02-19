let arr = ["apple", "red", "Cairo"];

for(let i = 0; i < arr.length ; i++) {
    arr[i] = arr[i].split("").reverse().join("").replace(/[aeiou]/gi, '*');
}

console.log(arr);
