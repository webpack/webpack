// The `else` printing its last item alone holds no parentheses to take off.
var log = [];
function hit(value) {
	log.push(value);
	return value;
}
function same(value) {
	if (hit(value)) hit("alike");
	else 0, hit("alike");
}
function kept(value) {
	if (hit(value)) hit("alike");
	else hit("first"), hit("alike");
}
[0, 1].forEach(function (value) {
	same(value);
	kept(value);
});
console.log(log.join());
