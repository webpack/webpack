const array = [{}, {}];
const object = { renamed: {}, value: 3 };

function arrayTarget() {
	let value = {};
	[, value] = array;
	console.log("array target");
}

function objectTarget() {
	let value = {};
	({ renamed: value } = object);
	console.log("object target");
}

function shorthandTarget() {
	let value = {};
	({ value } = object);
	console.log("shorthand target");
}

function arrayRestTarget() {
	let value = {};
	[...value] = array;
	console.log("array rest target");
}

function objectRestTarget() {
	let value = {};
	({ ...value } = object);
	console.log("object rest target");
}

function nestedTarget() {
	let value = {};
	[[value]] = [[1]];
	console.log("nested target");
}

function defaultedTarget() {
	let value = {};
	[value = 1] = [];
	console.log("defaulted target");
}

function parenthesizedTarget() {
	let value = {};
	[(value)] = array;
	console.log("parenthesized target");
}

function defaultIsRead() {
	let value = "default";
	let other;
	[other = value] = [];
	return other;
}

function computedKeyIsRead() {
	let value = 7;
	let other;
	({ [value]: other } = { 7: "seven", 8: "eight" });
	return other;
}

function memberBaseIsRead() {
	let value = { field: 1 };
	[value.field] = array;
	return value.field;
}

arrayTarget();
objectTarget();
shorthandTarget();
arrayRestTarget();
objectRestTarget();
nestedTarget();
defaultedTarget();
parenthesizedTarget();
console.log(defaultIsRead());
console.log(computedKeyIsRead());
console.log(memberBaseIsRead());
