// A left side printing as one of its parts keeps its group past the swapped operator.
var log = [];
function make(value) {
	log.push("make" + String(value));
	return value ? 0 : "made";
}
function hit(value) {
	log.push("hit" + String(value));
	return value;
}
function nullish(value) {
	var one = 1;
	value = make(value) ?? one;
	!value || value !== 0 || (one === 0 && hit(value));
}
function plain(value) {
	var one = 1;
	value = make(value) || one;
	!value || value !== 0 || (one === 0 && hit(value));
	return value;
}
[null, 0, 1, "text"].forEach(function (value) {
	log.push(String(nullish(value)));
	log.push(String(plain(value)));
});
console.log(log.join());
