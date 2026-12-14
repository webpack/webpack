console.shadowKey = function (undefined) {
	var object = {};
	object[undefined] = 2;
	return object[undefined];
};
console.pinnedKey = function (undefined) {
	eval("");
	var object = {};
	object[undefined] = 3;
	return object[undefined];
};
console.convertKey = {
	toString() {
		console.log("convert");
		return "slot";
	}
};
var convertedObject = {};
convertedObject[console.convertKey] = 4;
console.log(console.shadowKey("shadow"), console.pinnedKey("pinned"), convertedObject.slot);
console.log(({ [undefined]: function () {} }).undefined.name);
