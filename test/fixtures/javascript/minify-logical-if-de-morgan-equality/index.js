var log = [];
function foo(tag) {
	log.push(tag);
}
function typed(bar) {
	if (typeof bar !== "object" || bar === null) foo("typed");
}
function sequenced(a, b) {
	if (!(foo("seq"), b)) foo("sequenced");
}
var values = [0, 1, null, "", 2];
values.forEach(function (a) {
	values.forEach(function (b) {
		typed(a ? {} : b);
		sequenced(a, b);
	});
});
console.log(log.join());
