var out = {};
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
	out.exports = { createCircle, readsTwice };
})();
console.log(out.exports.createCircle({ radius: 3 }), out.exports.readsTwice("4"));
