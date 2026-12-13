var log = [];
function guarded(a, b, c) {
	if (a) return;
	if (b) return;
	if (c) return;
	log.push("ran");
}
function assigned(a, b) {
	if (a < 1) return;
	if (b.c) return;
	log.length = 0;
}
guarded(0, 0, 0);
guarded(0, 1, 0);
guarded(0, 0, 1);
assigned(1, log);
assigned(0, log);
console.log(log.join());
