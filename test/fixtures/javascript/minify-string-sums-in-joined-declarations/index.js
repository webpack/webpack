// A declaration joining the one before it adds its strings once.
function value() {
	return "v";
}
var first = 2 + 3 + "boo";
var second = value() + 2 + "X" + 3 + "boo";
let third = value() + "a";
let fourth = value() + "Y" + 4 + "bar" + 5;
const list = [value() + "L" + 1 + "l"];
const nested = { sum: value() + "N" + 6 + "n", call: String(value() + "C" + 7) };
console.log(first, second, third, fourth, list.join(), nested.sum, nested.call);
