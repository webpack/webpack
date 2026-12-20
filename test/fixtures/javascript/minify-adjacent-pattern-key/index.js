let four = 4;
let { [7 - four]: value } = { [1 + 2]: 42 };
console.log(value);
let target;
let second = 4;
({ [(5 + 2) - second]: target } = { [1 + 2]: 43 });
console.log(target);
