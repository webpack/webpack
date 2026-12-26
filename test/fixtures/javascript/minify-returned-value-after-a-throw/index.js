const log = [];
const step = 2;
try {
	(() => {
		var value;
		throw "thrown";
		return (value -= step);
	})();
} catch (error) {
	log.push(error);
}
function inside(value) {
	(() => {
		if (value) throw "inside";
		return log.push("returned");
	})();
}
inside(0);
try {
	inside(1);
} catch (error) {
	log.push(error);
}
console.log(log.join());
