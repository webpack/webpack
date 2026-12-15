"use strict";

function mutable(value) {
	var callback = function (item) {
		console.log("before", item);
	};
	value.swap = function () {
		callback = function (item) {
			console.log("after", item);
		};
	};
	if (value >= 0) return callback(1);
	return callback(2);
}
mutable({
	valueOf: function () {
		console.log("convert");
		this.swap();
		return 1;
	}
});

function finallyValue(test, callback) {
	try {
		if (test) return callback(1);
		return callback(2);
	} finally {
		console.log("finally");
	}
}
function logValue(value) {
	console.log("argument", value);
	return value;
}
console.log(finallyValue(true, logValue), finallyValue(false, logValue));

function named(test) {
	if (test) return function () {};
	return function () {};
}
console.log("names", JSON.stringify(named(true).name), JSON.stringify(named(false).name));

function heritage(test) {
	if (test) return class extends [void 0][0] {};
	return 1;
}
try {
	heritage(true);
} catch (error) {
	console.log("heritage", error.name);
}
console.log(heritage(false));

function staticKey(test, key) {
	if (test) return class { static [key]() {} };
	return 1;
}
try {
	staticKey(true, {
		toString: function () {
			console.log("static key");
			return "prototype";
		}
	});
} catch (error) {
	console.log("static", error.name);
}

function instanceKey(test, key) {
	if (test) return class { [key]() {} };
	return 1;
}
instanceKey(true, {
	toString: function () {
		console.log("instance key");
		return "method";
	}
});

function bare(test) {
	if (test) return;
	return 3;
}
console.log(bare(true), bare(false));

function scoped(test) {
	if (test) {
		let local = 4;
		return local;
	}
	return 5;
}
console.log(scoped(logValue(true)), scoped(logValue(false)));

function reference(flag, object) {
	function pick(test, value) {
		if (test) return value.method;
		return value.method;
	}
	return pick(flag, object)();
}
function missingReference(flag) {
	function pick(test) {
		if (test) return notDeclared;
		return notDeclared;
	}
	try {
		return typeof pick(flag);
	} catch (error) {
		return error.name;
	}
}
function deleteReference(flag, object) {
	function pick(test, value) {
		if (test) return value.method;
		return value.method;
	}
	return delete pick(flag, object);
}
function templateSite(flag, tag) {
	function pick(test) {
		if (test) return tag`value`;
		return tag`value`;
	}
	return pick(flag);
}
function tag(strings) {
	return strings;
}
var target = {
	method: function () {
		return this === void 0;
	}
};
console.log(
	"references",
	reference(true, target),
	reference(false, target),
	missingReference(true),
	missingReference(false),
	deleteReference(true, target),
	typeof target.method,
	templateSite(true, tag) === templateSite(false, tag)
);
