var trace = [];
var i = 0;
while (++i < 3) continue;
trace.push(i);
outer: for (i = 0; i < 3; i++) continue outer;
trace.push(i);
for (var key in { a: 1, b: 2 }) continue;
trace.push(key);
i = 0;
while (++i < 3) {
	try {
		trace.push("try" + i);
		continue;
	} catch (error) {
		continue;
	}
}
i = 0;
do {
	try {
		continue;
	} catch (error) {
		continue;
	}
} while (++i < 3);
trace.push(i);
for (i = 0; i < 3; i++)
	try {
		continue;
	} catch (error) {}
trace.push(i);
function forever() {
	do {
		try {
			continue;
		} catch (error) {
			continue;
		}
	} while (true);
}
trace.push(typeof forever);
function leave() {
	try {
		return;
	} catch (error) {
		return;
	}
}
trace.push(leave());
function caught() {
	try {
		return;
	} catch (error) {
		var kept = 1;
	}
	return kept;
}
trace.push(caught());
i = 0;
do {
	try {
		while ("" == typeof i);
	} finally {
		continue;
	}
	var late = "defined";
} while (++i < 3 && !late);
trace.push(i, late);
console.log(trace.join());
