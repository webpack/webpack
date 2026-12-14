var callable = ((value) => value)(function (first, second) { return 1; });
var constructor = ((value) => value)(class {});
var arrow = ((value) => value)((first, second) => first);
console.log("returned", callable.name, callable.length, constructor.name, arrow.name, arrow.length);

var object = (function (value) { return { value: value }; })(function () {});
var classObject = (function (value) { return { value: value }; })(class {});
console.log("properties", object.value.name, classObject.value.name);

(function (value = ((item) => item)(function () {})) {
	console.log("default", value.name);
})();

class Holder {
	value = ((item) => item)(function () {});
	static value = ((item) => item)(class {});
}
console.log("fields", new Holder().value.name, Holder.value.name);

var observed = ((value) => value)(class {
	static initial = this.name;
});
console.log("class initialization", observed.name, observed.initial);

function identity(value) { return value; }
var indirect = identity(function () {});
console.log("declaration", indirect.name);

var prefixed = (function (value) {
	console.log("prefix");
	return value;
})(function () {});
console.log("prefix value", prefixed.name);

var direct = function () {};
var named = function Original() {};
var DirectClass = class { static initial = this.name; };
console.log("kept", direct.name, named.name, DirectClass.name, DirectClass.initial);
