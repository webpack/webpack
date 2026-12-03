var calls = 0;
function check() {
	calls++;
	return calls > 1;
}
function alone() {
	if (check()) return;
	do 0;
	while (0);
}
function before(log) {
	if (check()) return;
	do {} while (false);
	log.push(calls);
}
var log = [];
alone();
alone();
before(log);
console.log(calls, log);
