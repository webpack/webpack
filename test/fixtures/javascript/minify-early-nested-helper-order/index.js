(function (api) {
	api.run = run;
	var scale = 3;
	function multiply(value) {
		return value * scale;
	}
	function run(value) {
		return multiply(value) + 1;
	}
	console.log(api.run(4));
})({});
