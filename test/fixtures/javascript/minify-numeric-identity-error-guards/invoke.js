function identityMessage(label, action, value) {
	try {
		console.log(label, action(value));
	} catch (error) {
		console.log(label, error.name, error.message);
	}
}
identityMessage("nested bigint", nested, BigInt(1));
identityMessage("nested object", nested, {
	valueOf: function () {
		console.log("nested valueOf");
		return BigInt(1);
	}
});
identityMessage("converted bigint", converted, BigInt(1));
identityMessage("converted object", converted, {
	valueOf: function () {
		console.log("converted valueOf");
		return BigInt(1);
	}
});
identityMessage("nested call number", nestedCall, 3);
identityMessage("nested call bigint", nestedCall, BigInt(1));
identityMessage("nested call object", nestedCall, {
	valueOf: function () {
		console.log("nested call valueOf");
		return BigInt(1);
	}
});
