var log = [];
function guarded(x) {
	function both() {
		log.push("first");
		log.push("second");
	}
	if (x) both();
}
function cased(x) {
	function both() {
		log.push("one");
		log.push("two");
	}
	switch (x) {
		case 1:
			both();
	}
}
function returned(x) {
	function both() {
		log.push("three");
		log.push("four");
	}
	if (!x) return;
	both();
}
guarded(0);
guarded(1);
returned(0);
returned(1);
cased(0);
cased(1);
console.log(log.join());
