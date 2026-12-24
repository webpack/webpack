// Known to decide when read, the left side still prints alone after.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function negated() {
	var one = 1;
	log.push(one);
	!(one) && hit(one);
	return one;
}
function plain() {
	var none = 0;
	log.push(none);
	(none) && hit(none);
	return none;
}
function either() {
	var one = 1;
	log.push(one);
	(one) || hit(one);
	return one;
}
[1].forEach(function (value) {
	log.push(String(negated(value)));
	log.push(String(plain(value)));
	log.push(String(either(value)));
});
console.log(log.join());
