export {};

function skipped() {
	throw new Error("must not run");
}

var object = ({}) ?? skipped();
var callable = (function () {}) ?? skipped();
var constructor = (class {}) ?? skipped();
for (let index = 0; index < 2; index++) {
	var awaited = ({ value: 1 }) ?? await skipped();
	console.log(index);
}
console.log("done");
