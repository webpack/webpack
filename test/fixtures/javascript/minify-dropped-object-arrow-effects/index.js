console.log(function () {
	var data = { value: "first" };
	console.log(data.value);
	return data.value;
}());
console.log(function () {
	var unused = console.log("init");
	console.log("body");
	return "end";
}());
