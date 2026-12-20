var log = [];
var sink = {
	get push() {
		log.push("getter");
		return function (value) {
			log.push(value);
		};
	}
};
// The getter sees neither the caught value nor the local set to it.
function caught(run) {
	var e;
	try {
		run();
	} catch (error) {
		e = error;
		sink.push(e);
	}
}
caught(function () {
	throw "boom";
});
// A closure reading the name keeps its write where it is.
function closed(run) {
	var e;
	try {
		run();
	} catch (error) {
		e = error;
		sink.push(e);
	}
	return function () {
		return e;
	};
}
console.log(closed(function () {
	throw "late";
})(), log.join());
