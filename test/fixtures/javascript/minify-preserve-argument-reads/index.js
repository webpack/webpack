function fields(input) {
	return { a: input.left, b: input.right };
}
console.log(fields({ get left() { console.log("get"); return 1; }, right: 2 }));
function collect(item) {
	var more = function (value) {
		var next = value.next;
		return next && next();
	};
	while (more(item)) item = item.next;
	return item;
}
console.log(collect({ next: () => false }).next());
