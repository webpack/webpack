var log = [];
function validate(error, trigger) {
	if (!error) return true;
	trigger("invalid");
	return false;
}
function counted(error, trigger) {
	if (!error) return true;
	trigger("counted");
	return 1;
}
function equal(kind, trigger) {
	if (kind === 1) return false;
	trigger("equal");
	return true;
}
function less(kind, trigger) {
	if (kind < 1) return false;
	trigger("less");
	return true;
}
function push(tag) {
	log.push(tag);
}
console.log(
	validate(0, push),
	validate(1, push),
	counted(0, push),
	counted(2, push),
	equal(1, push),
	equal(2, push),
	less(0, push),
	less(2, push),
	log.join()
);
