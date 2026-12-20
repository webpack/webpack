const id = x => x;
console.log(id(1, console.log(2)), id(3, 4));
console.log(id(7, console.log("first"), console.log("second")));
let value = 8;
console.log(id(value, value = 9), value);
function spread(values) {
	return id(...values);
}
console.log(spread([10, console.log("spread")]));
console.log(spread([11]));
