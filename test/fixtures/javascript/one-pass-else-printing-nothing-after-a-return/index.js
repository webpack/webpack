var calls = 0;
function check() {
	calls++;
	return calls > 1;
}
function run() {
	if (check()) return;
	else {
		do 0;
		while (0);
	}
}
run();
run();
console.log(calls);
