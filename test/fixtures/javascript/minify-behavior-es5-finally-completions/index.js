var events = [];
function finish(kind) {
	try {
		if (kind === 0) return "try";
		throw "thrown";
	} catch (error) {
		events.push(error);
		return "catch";
	} finally {
		events.push("finally:" + kind);
		if (kind === 2) return "override";
	}
}
console.log(finish(0), finish(1), finish(2));
outer: for (var index = 0; index < 3; index++) {
	try {
		if (index === 0) continue;
		if (index === 1) break outer;
	} finally { events.push("loop:" + index); }
}
console.log(events.join("|"));
