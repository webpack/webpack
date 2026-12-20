function logTheNine() {
	((three, nine) => { console.log(nine); })(...[3, 9]);
}
logTheNine();
console.log(((...values) => values.length)(...[1, 2]));
let count = 0;
const absent = null;
absent?.((value => console.log(value))(...[++count]));
console.log(count);
((value = console.log("default")) => { console.log(value); })(...[]);
console.log(((one, two) => [one, two])(...[console.log("left"), console.log("right")]));
console.log(((one) => one)(...[, "tail"]));
