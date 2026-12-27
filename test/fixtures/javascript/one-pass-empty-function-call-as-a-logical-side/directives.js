function run(value) {
	function empty() {}
	("keep ordinary string");
	value && empty(console.log("effect", value));
	return value;
}
console.log(run(0), run(2));
