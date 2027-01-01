function listed() {
	return { value() /* note */ { return [3]; } };
}
function added() {
	return { value(/* note */ a, b) { return a + b; } };
}
console.log(listed().value(), added().value(1, 2));
console.log({ value(// note
) { return 5; } }.value.length);
