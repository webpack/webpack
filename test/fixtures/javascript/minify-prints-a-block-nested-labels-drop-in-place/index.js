var log = [];
function check(value) {
	log.push("check");
	return value;
}
function inner(value) {
	outer: inner: {
		log.push("start");
		if (check(value)) break inner;
		log.push("rest");
	}
	log.push("after");
}
function three(value) {
	first: second: third: {
		log.push("start");
		if (check(value)) break third;
		log.push("rest");
	}
	log.push("after");
}
function outerBreak(value) {
	outer: inner: {
		log.push("start");
		if (check(value)) break outer;
		log.push("rest");
	}
	log.push("after");
}
function mixedBreaks(value) {
	outer: inner: {
		if (check(value)) break inner;
		if (check(!value)) break outer;
		log.push("rest");
	}
	log.push("after");
}
function joinedAfter(value) {
	outer: {
		inner: {
			log.push("start");
			if (check(value)) break inner;
			log.push("rest");
		}
		log.push("middle");
	}
	log.push("after");
}
function loopAfter() {
	outer: {
		log.push("start");
		for (;;) break;
	}
	log.push("after");
}
function branches(value) {
	if (check(value)) labeled: {
		log.push("then");
	}
	else log.push("else");
	if (check(value)) looped: for (;;) break looped;
	else log.push("not looped");
}
inner(1);
inner(0);
three(1);
three(0);
outerBreak(1);
outerBreak(0);
mixedBreaks(1);
mixedBreaks(0);
joinedAfter(1);
joinedAfter(0);
loopAfter();
branches(1);
branches(0);
console.log(log.join());
