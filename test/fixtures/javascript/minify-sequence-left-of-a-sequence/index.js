var log = [];
function count() {
	log.push(arguments.length);
	return [].join.call(arguments);
}
function passed(value) {
	return count(((value = 1), (value, 2)), value);
}
function listed(value) {
	return [((value = count()), (value, 3)), value].length;
}
function keyed(value) {
	return { first: ((value = 4), (value, 5)), second: value }.first;
}
console.log(passed(0), listed(0), keyed(0), log.join());
