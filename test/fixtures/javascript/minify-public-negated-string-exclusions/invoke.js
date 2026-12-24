var trace = [];
var value = {
	valueOf: function () {
		trace.push(trace.length + 1);
		return trace.length === 1 ? "other" : "second";
	}
};
console.log(excluded(value), trace.join());
