Array.prototype.join = function () {
	console.log("replacement", this.length);
	return "replaced";
};
function values(p) {
	var a = p + 0,
		b = p + 10;
	return [a, a, b, b].join();
}
console.log(values(1));
