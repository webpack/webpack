globalThis.probe = function(handler) { try { handler(function() {
var calls = 0;
function step() {
	calls++;
	return true;
}
function run(t) {
	if (t) return;
	else {
		var left = 2;
		while (step() && --left > 0) calls += 10;
	}
}
run(true);
console.log(calls);

}); } catch(error) { console.log(error.message); } };
