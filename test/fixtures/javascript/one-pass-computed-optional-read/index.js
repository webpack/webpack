const options = { key: 42 };
console.log(options?.[null || "key"]);
function read(object) {
	return object?.[(console.log("key"), "key")];
}
console.log(read(null), read({ key: 7 }));
