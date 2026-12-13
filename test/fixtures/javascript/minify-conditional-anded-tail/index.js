var log = [];
function y(name) {
	log.push(name);
	return name;
}
function pick(a, b) {
	return a ? y("tail") : b && y("tail");
}
function other(a, b) {
	return a ? y("left") : b && y("right");
}
console.log(
	[pick(1, 0), pick(0, 1), pick(0, 0), pick(0, ""), other(0, 1), other(1, 0)].join(),
	log.join()
);
