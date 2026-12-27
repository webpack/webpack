(0,
{
	set discard(value) {
		console.log("setter", value);
	}
}).discard = console.log("setter-rhs");
(console.log("receiver-prefix"), {}).discard = console.log("prefix-rhs");
(0,
new Proxy(
	{},
	{
		set(target, key, value) {
			console.log("proxy", key, value);
			return true;
		}
	}
)).discard = console.log("proxy-rhs");
console.log("read", ((0, {}).keep = 7));
console.log(
	"read-call",
	((0, {}).method = function () {
		return this === void 0;
	})()
);
console.log(
	"read-tag",
	((0, {}).method = function (parts) {
		return parts[0];
	})`tag`
);
console.product = function (value) {
	(0, {}).discard = value * 1n;
};
for (var value of [2, 1n]) {
	try {
		console.log("product", console.product(value));
	} catch (error) {
		console.log(
			"product error",
			error.constructor === TypeError,
			error.name,
			error.message
		);
	}
}
try {
	(0, {}).discard = console.missing("missing-argument");
} catch (error) {
	console.log(
		"call error",
		error.constructor === TypeError,
		error.name,
		error.message
	);
}
try {
	(0, []).length = -1;
} catch (error) {
	console.log(
		"length error",
		error.constructor === RangeError,
		error.name,
		error.message
	);
}
try {
	(0, function () {}).name = console.log("name-rhs");
} catch (error) {
	console.log("name error", error.constructor === TypeError, error.name);
}
try {
	(0, /x/).source = console.log("source-rhs");
} catch (error) {
	console.log(
		"regexp error",
		error.constructor === TypeError,
		error.name,
		error.message
	);
}
try {
	(0, {}).discard = {
		get value() {
			throw new TypeError("authored message");
		}
	}.value;
} catch (error) {
	console.log(
		"authored",
		error.constructor === TypeError,
		error.name,
		error.message
	);
}
