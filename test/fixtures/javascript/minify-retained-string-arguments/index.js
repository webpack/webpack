function extract(obj) {
	var a;
	let b;
	({ a, b } = obj);
	console.log(b);
}
extract({
	get a() {
		var s = "side effect";
		console.log(s);
		return s;
	},
	b: 4
});
