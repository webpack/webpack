var scalar = function scalar(value) {
	return Boolean(value);
};
var alias = scalar;
console.log(alias.name, scalar(1), alias(2));
function hold(value) {
	return value;
}
var handed = function handed(value) {
	return value ? "yes" : "no";
};
var saved = hold(handed);
console.log(saved === handed, saved(0), handed(1));
var named = function own(value) {
	return own.name + value;
};
console.log(named(3));
