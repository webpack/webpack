var log = [];
a: while (1) {
	b: {
		break a;
	}
}
c: for (;;) {
	d: {
		break d;
	}
	log.push("after");
	break;
}
console.log(log.join());
