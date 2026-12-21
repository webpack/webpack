console.rotationMember = function (value) {
	return ("a" + ("b" + value + "c")).length;
};
console.rotationCall = function (value) {
	try {
		return ("a" + ("b" + value + "c"))();
	} catch (error) {
		return error.name;
	}
};
console.rotationTag = function (value) {
	try {
		return ("a" + ("b" + value + "c"))`value`;
	} catch (error) {
		return error.name;
	}
};
console.rotationNew = function (value) {
	try {
		return new ("a" + ("b" + value + "c"))();
	} catch (error) {
		return error.name;
	}
};
console.rotationKey = function (value) {
	return { abXc: 7 }["a" + ("b" + value + "c")];
};
console.rotationUpdate = function (value) {
	try {
		return ++("a" + ("b" + value + "c")).length;
	} catch (error) {
		return error.name;
	}
};
console.rotationNumeric = function (value) {
	return "a" + (1 + value + "c");
};
console.rotationUnknown = function (value) {
	return "a" + (value + "b" + "c");
};
var value = {
	[Symbol.toPrimitive](hint) {
		console.log("coerce", hint);
		return "X";
	}
};
console.log(console.rotationMember(value));
console.log(console.rotationCall(value));
console.log(console.rotationTag(value));
console.log(console.rotationNew(value));
console.log(console.rotationKey(value));
console.log(console.rotationUpdate(value));
console.log(console.rotationNumeric(2), console.rotationUnknown(2));
