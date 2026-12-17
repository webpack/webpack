function report(value) {
	console.log("report", Number(value));
}
report(1);
report(2);

let reads = 0;
Object.defineProperty(globalThis, "argumentValue", {
	configurable: true,
	get() {
		console.log("read", ++reads);
		return reads;
	}
});
report(argumentValue);
report(5);

function check(value) {
	console.log("check", value);
	return value;
}
console.log(check(1) && true || check(2));
console.log(check(2) && true || check(1));

const converted = {
	valueOf() {
		console.log("convert");
		return 7;
	}
};
report(converted);
report(8);

console.log(1, 2);
console.log(3, 4);
