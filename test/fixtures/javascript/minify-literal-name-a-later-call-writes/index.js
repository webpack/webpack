var log = [];
function run(callback) {
	log.push("run");
	return callback();
}
var held = { first: 1, second: 2 };
console.log(
	(function (taken) {
		held = { first: 3, second: 4 };
		return taken.first + taken.second;
	})(held)
);
function hoisted() {
	var list = [1];
	change(), log.push(list.length);
	function change() {
		run(() => {
			list = [1, 2];
		});
	}
}
function passed() {
	var list = [1];
	return (
		run(() => {
			list = [1, 2, 3];
		}),
		(function (taken) {
			list = [];
			return taken.length;
		})(list)
	);
}
function after() {
	var list = [1];
	run(() => {}),
		log.push(list.length),
		run(() => {
			list = [1, 2];
		});
}
hoisted();
after();
console.log(passed(), log.join());
