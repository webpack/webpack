var trace = [];
var storage = [1, 2];
var words = new Proxy(storage, {
	get: function (target, key) {
		trace.push("get " + String(key));
		return target[key];
	},
	set: function (target, key, value) {
		trace.push("set " + String(key) + " " + value);
		target[key] = value;
		return true;
	}
});
var state = {
	get words() {
		trace.push("words");
		return words;
	}
};
