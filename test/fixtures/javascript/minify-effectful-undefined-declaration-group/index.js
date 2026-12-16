function joined(object, target) {
	const voided = void object.first;
	const equal = object.second === undefined;
	return target.send({ "voided": voided, "equal": equal });
}
function alone(object, target) {
	const only = void object.first;
	return target.send(only);
}
var object = {
	get first() { console.log("first"); return 1; },
	get second() { console.log("second"); return 2; }
};
var target = {
	get send() {
		console.log("callee");
		return function (value) { console.log(JSON.stringify(value)); };
	}
};
joined(object, target);
alone(object, target);
