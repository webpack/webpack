for (const value of [
	2,
	Symbol("opaque"),
	BigInt(1),
	{
		valueOf() {
			console.log("coerced");
			return BigInt(1);
		}
	}
]) {
	try {
		console.checkUnreadNative(value);
	} catch (error) {
		console.log("native-error", error.name, error.message);
	}
}
console.checkUnreadComments(7);
console.checkUnreadEval(8);
console.checkUnreadDefault(9);
const receiver = {
	label: "receiver",
	method() {
		"use strict";
		console.log("receiver", this === receiver);
	}
};
console.checkUnreadReceiver(receiver);
