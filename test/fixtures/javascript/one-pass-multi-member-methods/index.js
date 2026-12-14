var object = {
	read() { return 4; },
	value: 3,
	text() { return "abc"; },
	context() { return this.value; }
};
console.log(object.read(), object.text(), object.context());
var wrapper = { read() { return 1; } };
console.log(wrapper.read());
var proto = { __proto__() { return 2; } };
console.log(proto.__proto__());
