var events = [];
function moved(limit) {
	var count = 0;
	events.push("head");
	unused: for (; count++ < limit;) {
		events.push(count);
		if (count === limit) break;
	}
	return count;
}
console.log(moved(3));

events.push("retained");
kept: for (var i = 0; i < 3; i++) {
	if (i === 1) continue kept;
	events.push(i);
}

events.push("nested");
outer: inner: for (var j = 0; j < 2; j++) events.push(j);

events.push("comment");
/*! keep */ comment: for (var k = 0; k < 1; k++) events.push(k);

events.push("declaration");
declaration: for (var value = 0; value < 2; value++) events.push(value);

events.push("enumeration");
enumeration: for (var key in { first: 1 }) events.push(key);
console.log(events.join("|"));
