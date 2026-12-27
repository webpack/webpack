function scalar(a) {
	if (a) return "yes";
	return "no";
}
function invoke(handler) {
	try {
		handler(scalar(1));
	} catch (e) {
		console.log(e.name, e.message);
	}
}
invoke(function () {
	throw new Error("named scalar authored");
});
function receiver() {
	return this.value;
}
var object = { value: 7, method: receiver };
console.log(object.method(), (0, object.method) === receiver, scalar(0));
try {
	(0, object.method)();
} catch (e) {
	console.log(e.name);
}
