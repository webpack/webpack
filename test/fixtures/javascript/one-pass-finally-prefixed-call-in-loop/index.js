var calls = [];
function finallyNotify(m) {
	calls.push(m);
}
(function (m) {
	for (var i = 0; i < 2; i++) {
		if (m.length > i) {
			finallyNotify(m);
		} else break;
	}
})("note {calls.push('block')} end");
console.log(calls);
