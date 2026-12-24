// `x!=null&&x` prints the value the first read took, not the bare name.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function loose(value) {
	value = make(value);
	if (value != null && value) hit(1);
}
function strict(value) {
	value = make(value);
	if (value !== undefined && value) hit(1);
	else other(1);
}
function chooses(value) {
	value = make(value);
	return value != null && value ? hit(1) : other(1);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(loose(value)));
	log.push(String(strict(value)));
	log.push(String(chooses(value)));
});
console.log(log.join());
