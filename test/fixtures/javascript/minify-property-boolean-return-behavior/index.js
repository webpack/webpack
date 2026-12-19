function f0(object, key) {
	var value = object[key];
	return delete value;
}
const object = Object.defineProperty({}, "key", {
	get: function getValue() {
		console.log("get", getValue.caller === f0);
		return 7;
	}
});
console.log(f0(object, { toString() { console.log("key"); return "key"; } }));
try { f0(null, "key"); } catch (error) { console.log(error.name); }
