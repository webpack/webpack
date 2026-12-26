// A default passing a parameter declared after it throws, though the function
// it passes it to reads none; one declared before it is set.
const log = [];
const attempt = (run) => {
	try {
		log.push(run());
	} catch (error) {
		log.push(error.name);
	}
};
const later = function (
	first = (() => {
		(() => 1)(second);
	})(),
	second
) {};
const returned = function (first = (() => 1)(second), second) {
	return first;
};
const own = function (first = ((value) => value)(first)) {
	return first;
};
const earlier = function (first, second = ((value) => value + 1)(first)) {
	return second;
};
attempt(() => {
	if (later(...[]));
});
attempt(() => returned(undefined, 2));
attempt(() => returned(3, 2));
attempt(() => own());
attempt(() => earlier(4));
console.log(log.join());
