function test(a, b) {
	let wrapper = e => e;
	return ((wrapper = e => ["not", e]), a) ? wrapper(b) : wrapper(1);
}
console.log(test(true, "bad"), test(false, "unused"));
