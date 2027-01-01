var log = [];
function count(value) {
	if (value) count(value - 1);
	log.push(value);
	return value;
}
count(2);
function named(value) {
	log.push(named.name.length > 0);
	return value && named(value - 1);
}
log.push(named(1));
function shared(value) {
	return value ? shared(value - 1) + 1 : 0;
}
log.push(shared(2), shared(3));
function shadow(value) {
	return value ? shadow(value - 1) : typeof count;
}
(function (count) {
	log.push(shadow(1), count);
})(7);
console.log(log.join());
