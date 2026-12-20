var original = String.prototype.concat;
try {
	String.prototype.concat = function () {
		return "custom";
	};
	console.log(`a${1}`.concat("b"));
} finally {
	String.prototype.concat = original;
}
