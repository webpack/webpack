console.runCatch = function (label, callback) {
	try { console.log(label, callback()); }
	catch (error) { console.log(label, error.name); }
};
var outer = "outside";
console.runCatch("function binding", function () {
	try {} catch (outer) {
		if (0) { try {} catch (outer) { var outer = 3; } }
	}
	return outer;
});
console.log("outside binding", outer);

console.runCatch("initializer", function () {
	var value = "function";
	try { throw "catch"; } catch (value) {
		var value = "updated";
		console.log("catch value", value);
		if (0) { try {} catch (value) { var value; } }
	}
	return value;
});

console.runCatch("surviving catch", function () {
	try { throw 0; } catch (value) {
		while (0) { try {} catch (value) { var value; } }
		value = 2;
		console.log("live value", value);
	}
	return value;
});

console.runCatch("nested names", function () {
	var value = "function";
	try { throw "outer"; } catch (value) {
		if (0) { try {} catch (other) { var value; } }
		try { throw "inner"; } catch (other) {
			if (0) { var value; }
			console.log("inner value", other);
		}
		console.log("outer value", value);
	}
	return value;
});

console.runCatch("pinned", function () {
	try {} catch (value) {
		if (0) { try {} catch (value) { var value; } }
	}
	return eval("typeof value");
});

console.runCatch("loop closures", function () {
	var callbacks = [];
	for (var index = 0; index < 2; index++) {
		try { throw index; } catch (value) {
			if (0) { try {} catch (value) { var value; } }
			callbacks.push(function () { return value; });
		}
	}
	return callbacks[0]() + "," + callbacks[1]();
});

console.runCatch("pattern", function () {
	if (0) {
		try { throw { value: 1 }; } catch ({ value }) { var unrelated; }
	}
	return unrelated;
});

console.runCatch("arguments", function () {
	try { throw 1; } catch (arguments) {
		if (0) { try {} catch (arguments) { var arguments; } }
	}
	return arguments.length;
});
console.runCatch("mixed names", function () {
	try {} catch (error) {
		if (0) {
			try {} catch (error) { var error, needed = "unreached"; }
		}
	}
	return needed;
});
delete console.runCatch;
