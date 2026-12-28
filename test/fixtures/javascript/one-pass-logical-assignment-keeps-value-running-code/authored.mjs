function pure(value) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
function probe(handler) {
	try {
		handler(pure(0));
	} catch (error) {
		console.log("handler", error.name, error.message);
	}
}
probe(null);
var trace = [];
try {
	throw {
		name: "Authored",
		get message() {
			trace.push("message");
			return "exact custom message";
		}
	};
} catch (error) {
	console.log(error.name, error.message, trace.join(","));
}
