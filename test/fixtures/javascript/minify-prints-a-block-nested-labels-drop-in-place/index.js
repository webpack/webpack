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
function guardedVar(value) {
	labeled: {
		log.push("start");
		if (check(value)) break labeled;
		log.push("rest");
		var inside = log.push("inside");
	}
	var after = log.push("after");
	log.push(String(inside), String(after));
}
function guardedVarOnly(value) {
	labeled: {
		if (check(value)) break labeled;
		var inside = log.push("inside");
	}
	var after = log.push("after");
	log.push(String(inside), String(after));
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
guardedVar(1);
guardedVar(0);
guardedVarOnly(1);
guardedVarOnly(0);
console.log(log.join());
