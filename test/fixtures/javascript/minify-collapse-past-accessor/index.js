function make(x, y) {
	var z = x + y;
	return {
		get value() {
			console.log("get");
			return 7;
		},
		result: z
	};
}
var object = make(1, 2);
console.log(object.result, object.value);
