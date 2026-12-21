function walk(item) {
	var more = function (value) {
		var next = value.next;
		return next && next.start !== next.end;
	};
	while (more(item)) item = item.next;
	return item;
}
var root = { get next() { console.log("read"); return { start: 1, end: 2 }; } };
console.log(walk(root).start, walk({ start: 3 }).start);
