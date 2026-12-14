console.value = "keep";
console.readLiteral = function () { console.log("read"); return console.value; };
console.checkLiteral = function (label, make) {
	try { console.log(label, make()); }
	catch (error) { console.log(label, error.name); }
};
console.checkLiteral("object effects", function () {
	let value = console.readLiteral();
	let object = { item: console.log(value) };
	void object;
	return 1;
});
console.checkLiteral("array effects", function () {
	let value = console.readLiteral();
	let array = [console.log(value)];
	void array;
	return 2;
});
console.checkLiteral("still read", function () {
	let value = console.readLiteral();
	let object = { [`${value}_key`]: 0 };
	void object;
	console.log("retained", value);
	return 3;
});
console.checkLiteral("nested", function () {
	let value = console.readLiteral();
	let array = [value];
	let object = { item: array };
	void object;
	return 4;
});
console.checkLiteral("surviving null check", function () {
	let value = console.readLiteral();
	let object = { item: value };
	return (object == null ? { item: "missing" } : object).item;
});
console.checkLiteral("removed null check", function () {
	let value = console.readLiteral();
	let object = { item: value };
	object != null && object;
	return 5;
});
console.checkLiteral("escaping method", function () {
	let value = console.readLiteral();
	let object = { method: function () { return value; } };
	console.savedLiteral = object.method;
	return 6;
});
console.log("saved", console.savedLiteral());
console.checkLiteral("unused getter", function () {
	let value = console.readLiteral();
	let object = { get item() { console.log("getter", value); return value; } };
	void object;
	return 7;
});
console.checkLiteral("pinned", function () {
	let value = "pinned";
	let object = { [`${value}_key`]: 0 };
	void object;
	return eval("value");
});
delete console.savedLiteral;
delete console.checkLiteral;
delete console.readLiteral;
delete console.value;
