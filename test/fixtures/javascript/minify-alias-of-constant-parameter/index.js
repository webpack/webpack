var log = [];
var unknown = log.length;

// called after its body, with a number each read prints
(function () {
	function declared(value) {
		var self = value;
		log.push(self);
		log.push(typeof self, self + 1);
	}
	declared(5);
	var assigned = function (value) {
		var self = value;
		if (unknown) log.push(self);
		log.push(self, -self);
	};
	assigned(-3);
})();

// read in parentheses, which keeps the name from taking its value early
(function (value) {
	var self = value;
	log.push((self));
	log.push((self));
})(7);

// a longer value keeps the parameter, which the alias prints
(function () {
	function long(value) {
		var self = value;
		log.push(self);
		log.push(self);
	}
	long("a longer text");
})();

// one alias already holds the constant, one is set to a name that stays
(function () {
	var known = 2;
	var first = known;
	log.push(first, known);
	function passed(value, other) {
		var self = value, kept = other;
		log.push(self, kept);
		log.push(self, kept);
	}
	passed(1, log.length);
})();

console.log(log.join());
