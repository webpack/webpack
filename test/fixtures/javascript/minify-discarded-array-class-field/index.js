function build() {
	let value = first();
	return [
		class {
			static x = second();
		},
		value
	];
}
function first() {
	console.log("first");
	return 1;
}
function second() {
	console.log("second");
}
build();
