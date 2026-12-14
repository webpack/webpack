function greeter() {
	return { message: "Hello there" };
}
var greeting = greeter();
console.log(greeting.message);
var first = greeter(), second = greeter();
console.log(first === second);

let calls = 0;
function effectfulFactory() {
	calls++;
	return { value: "effect" };
}
var effectful = effectfulFactory();
console.log(effectful.value, calls);

function defaultedFactory(value = (calls++, 1)) {
	return { value: "default" };
}
var defaulted = defaultedFactory();
console.log(defaulted.value, calls);

function getterFactory() {
	return {
		get value() {
			calls++;
			return "getter";
		}
	};
}
var getter = getterFactory();
console.log(getter.value, calls);

function mutableFactory() {
	return { value: "before" };
}
var mutable = mutableFactory();
(function (value) {
	value.value = "after";
})(mutable);
console.log(mutable.value);
console.mutateReturnedObject = function (value) {
	value.value = "unknown";
};
var escaped = mutableFactory();
console.mutateReturnedObject(escaped);
console.log(escaped.value);

function closureFactory() {
	return { value: function () { return closureFactory; } };
}
var closure = closureFactory();
console.log(closure.value() === closureFactory);

try {
	switch (1) {
		case 0:
			const lexicalFactory = () => ({ value: "unreached" });
			break;
		case 1:
			var lexical = lexicalFactory();
			console.log(lexical.value);
	}
} catch (error) {
	console.log(error.name);
}
