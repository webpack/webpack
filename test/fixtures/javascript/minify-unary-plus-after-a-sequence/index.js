var log = [];
var value = {
	valueOf: function () {
		log.push("convert");
		return 5;
	}
};
function step(name) {
	log.push(name);
}
var results = [
	(step("left"), 0) - +value,
	(step("times"), 2) * +value,
	+value - (step("right"), 1)
];
console.log(results.join(), log.join());
