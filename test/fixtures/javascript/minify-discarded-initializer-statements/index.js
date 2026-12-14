var unused = function () {
	for (let key in { value: 1 }) console.log("body", key);
	try {
		console.log("try");
	} catch (error) {
		console.log(error.name);
	}
}();
console.log("done");
