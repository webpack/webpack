console.log(function () {
	var object = { p: 1 }, values = [object];
	console.log(values[0].p);
	return object.p;
}());
console.log(function () {
	var object = { p: 1 }, values = [object];
	values[0].p = 7;
	return object.p;
}());
console.log(function () {
	var fn = function () { return Array.isArray(this); }, values = [fn];
	return values[0]();
}());
try {
	var missing = [missingElement];
	console.log(typeof missing[0]);
} catch (error) { console.log(error.name); }
console.log(function () {
	var object = { p: 1 }, values = [object];
	return [delete values[0], object.p];
}());
console.log(function () {
	var object = { p: 1 }, values = [object];
	return values[(console.log("key"), 0)].p;
}());
console.log(function () {
	var object = { p: 1 }, values = [object, console.log("other")];
	return values[0].p;
}());
console.log(function () {
	var object = { p: 1 }, values = [object];
	object = { p: 2 };
	return [values[0].p, object.p];
}());
