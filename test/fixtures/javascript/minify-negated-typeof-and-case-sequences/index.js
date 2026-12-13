var log = [];
function check(b) {
	if (!(typeof maybeMissing < "u" && !b)) throw new Error("missing");
	log.push("present");
}
function pick(a, b) {
	switch (a) {
		case 1:
			if (b) {
				log.push("b");
			}
			log.push("one");
	}
}
for (var i = 0; i < 2; i++) {
	try {
		check(i);
	} catch (error) {
		log.push(error.message);
	}
}
pick(1, 1);
pick(1, 0);
pick(2, 1);
console.log(log.join());
