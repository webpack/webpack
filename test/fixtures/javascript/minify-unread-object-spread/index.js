var log = [];
var source = {
	get a() {
		log.push("a");
		return 1;
	}
};
function note(value) {
	log.push(value);
	return value;
}
function unread(bound) {
	({ x: 123, bound, ...bound, y: 234 });
	({ first: note("first"), ...bound, last: note("last") });
}
unread(source);
console.log(log.join());
