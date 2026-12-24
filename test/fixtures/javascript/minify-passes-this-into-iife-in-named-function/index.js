var Foo = function Foo() {
	(function (instance, Constructor) {
		if (!(instance instanceof Constructor)) {
			throw new TypeError("Cannot call a class as a function");
		}
	})(this, Foo);
};
var foo = new Foo();
console.log(foo instanceof Foo, Foo.call(foo), Foo.call(new Foo()));
