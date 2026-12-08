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
guarded(0);
guarded(1);
cased(0);
cased(1);
console.log(log.join());
