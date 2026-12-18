var log = [];
function a(value) {
	log.push("a" + value);
	return value;
}
function loop(t, u) {
	for (var i = 0; i < 2; i++) {
		log.push(i);
		if (a(t)) {
			continue;
		} else if (a(u)) {
			log.push("z");
			continue;
		} else {
			continue;
		}
	}
}
loop(0, 1);
loop(1, 0);
console.log(log.join());
