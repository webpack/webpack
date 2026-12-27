function run(value) {
	async function empty() {}
	function* other() {}
	console.log(typeof empty, typeof other, value);
	return value;
}
console.log(run(3));
