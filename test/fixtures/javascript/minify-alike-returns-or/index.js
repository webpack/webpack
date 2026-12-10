var log = [];
function once(state) {
	if (state.ran) return state.value;
	state.ran = true;
	state.value = log.length;
	log.push("ran");
	return state.value;
}
function single(list) {
	if (list.length > 1) return list.length;
	list.push(0);
	return list.length;
}
function wrapped(state, flag) {
	if (flag) return state.count;
	state.count = flag ? 1 : 2;
	return state.count;
}
var state = {};
once(state);
once(state);
console.log(state.value, single([1, 2]), single([1]), wrapped({ count: 5 }, 1), wrapped({}, 0), log.join());
