var originalJoin = Array.prototype.join;
var result;
try {
	Array.prototype.join = function(separator) {
		return "custom:" + this.length + ":" + originalJoin.call(this, separator);
	};
	result = [unknown(), "foo", 1, 2, 3, "bar"].join("");
} finally { Array.prototype.join = originalJoin; }
console.log(result);
