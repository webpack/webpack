console.log(typeof foo, typeof foobar, typeof bar);
console.log(
	Object.prototype.hasOwnProperty.call(this, "foo"),
	Object.prototype.hasOwnProperty.call(this, "foobar"),
	Object.prototype.hasOwnProperty.call(this, "bar")
);
console.log(
	Object.getOwnPropertyDescriptor(this, "foo").writable,
	Object.getOwnPropertyDescriptor(this, "foo").enumerable,
	Object.getOwnPropertyDescriptor(this, "foo").configurable
);
console.log(
	Object.keys(this)
		.filter(function (name) {
			return name === "foo" || name === "foobar";
		})
		.join(",")
);
