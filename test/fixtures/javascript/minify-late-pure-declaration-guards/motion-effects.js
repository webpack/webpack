var log = [];
var receiver = {
	value: 7,
	run: function () {
		"use strict";
		log.push("receiver:" + (this === receiver));
		return this === receiver;
	}
};
function identity(value) {
	return value;
}
var alias = identity;
console.log(
	"identity",
	identity(1),
	alias((log.push("arg"), receiver.run)).call(receiver)
);
var localToken = 3;
function evalIdentity(value) {
	return value;
}
var evalAlias = evalIdentity;
console.log("eval", evalIdentity(1), evalAlias(eval)("typeof localToken"));
function deleteIdentity(value) {
	return value;
}
var deleteAlias = deleteIdentity;
console.log(
	"delete",
	deleteIdentity(1),
	delete deleteAlias(receiver.value),
	receiver.value
);
function anonymousIdentity(value) {
	return value;
}
var anonymousAlias = anonymousIdentity;
console.log(
	"anonymous",
	anonymousIdentity(1),
	anonymousAlias(function () {}).name
);
function classIdentity(value) {
	return value;
}
var classAlias = classIdentity;
console.log("class-name", classIdentity(1), classAlias(class {}).name);
try {
	function nativeIdentity(value) {
		return value;
	}
	console.log(nativeIdentity(1n) * 1);
} catch (error) {
	console.log("native-error", error.name, error.message);
}
try {
	function authoredIdentity(value) {
		return value;
	}
	var authoredAlias = authoredIdentity;
	console.log(
		authoredIdentity(1),
		authoredAlias(
			(log.push("throw"),
			(function () {
				throw new TypeError("authored argument failure");
			})())
		)
	);
} catch (error) {
	console.log("authored-error", error.name, error.message);
}
console.log("effects", log.join("|"));
