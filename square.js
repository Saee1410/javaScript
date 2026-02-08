let nums = [2, 3, 4, 5, 6];

nums.map((val) => {
    console.log(val);
});

let calSquares = ((num) => {
console.log(num * num);
});

nums.forEach(calSquares);