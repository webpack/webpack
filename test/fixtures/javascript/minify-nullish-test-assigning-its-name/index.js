var calls = 0;
function make() {
	calls++;
	return { calls: calls };
}
var failure;
failure != null ? failure : (failure = make());
failure != null ? failure : (failure = make());
console.log(failure.calls, calls);
