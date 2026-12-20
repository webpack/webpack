const foo = "value";
console.log(foo);
const bar = "some-url";
console.log(bar);
const a = "x";
console.log(a);
const packed = "packed";
console.log(packed, 0);

try {
	console.log(later);
} catch (error) {
	console.log(error.name);
}
const later = "later";
console.log(later);

function captured() {
	return forward;
}
try {
	console.log(captured());
} catch (error) {
	console.log(error.name);
}
const forward = "forward";
console.log(captured());

try {
	console.log(hoisted());
} catch (error) {
	console.log(error.name);
}
const future = "future";
function hoisted() {
	return future;
}
console.log(hoisted());

let mutable = "before";
function mutate() {
	mutable = "after";
}
mutate();
console.log(mutable);
