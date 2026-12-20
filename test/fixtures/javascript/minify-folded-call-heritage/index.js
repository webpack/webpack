function identity(value) {
	return value;
}
function forward(value) {
	return identity(value);
}
try {
	(class extends forward(undefined) {});
	console.log("undefined accepted");
} catch (error) {
	console.log("undefined", error.name);
}
try {
	class Invalid extends forward(void 0) {}
	console.log("void accepted");
} catch (error) {
	console.log("void", error.name);
}
try {
	(class extends forward([void 0][0]) {});
	console.log("array accepted");
} catch (error) {
	console.log("array", error.name);
}
try {
	(class extends forward(1) {});
	console.log("number accepted");
} catch (error) {
	console.log("number", error.name);
}
(class extends forward(null) {});
console.log("null accepted");
try {
	(class extends (() => {})() {});
	console.log("empty accepted");
} catch (error) {
	console.log("empty", error.name);
}
