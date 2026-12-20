function describe(value) {
	return ["number" === typeof value, typeof value == "function"];
}
console.log(describe(4).join(","));
console.log(describe(function () {}).join(","));
