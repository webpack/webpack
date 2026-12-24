var log = [];
function lowered(value) {
	if (value) {
		let make2 = function () {
			return value;
		};
		var make = make2;
		log.push(make2());
	}
	function make() {
		return "outer";
	}
	return make();
}
function redeclared(value) {
	var make = function () {
		return value;
	};
	var held = make;
	log.push(make());
	var held;
	return held;
}
function unread(value) {
	var make = function () {
		return value;
	};
	var held = make;
	log.push(make());
	var held;
}
unread("unread");
console.log(lowered(0), lowered("inner"), redeclared(2)(), log.join());
