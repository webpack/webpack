function status(state) {
	var uninitialized = -1;
	if (state.status === uninitialized) return "unset";
	return "set";
}
function shift(read) {
	var offset = -1;
	return read() - offset;
}
console.log(status({ status: -1 }), status({ status: 0 }));
console.log(shift(() => 2));
