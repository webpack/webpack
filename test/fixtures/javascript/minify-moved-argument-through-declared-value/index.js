(function () {
	function getSize(value) {
		var parsed = parseFloat(value);
		return parsed;
	}
	function createCircle(info) {
		var diameter = getSize(info.radius * 2 + "");
		return [diameter, diameter / 2];
	}
	function readsTwice(value) {
		var parsed = parseFloat(value);
		return parsed + parsed;
	}
	module.exports = { createCircle, readsTwice };
})();
console.log(module.exports.createCircle({ radius: 3 }), module.exports.readsTwice("4"));
