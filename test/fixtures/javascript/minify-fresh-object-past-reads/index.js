let log = [];
let proto = {
	get seen() {
		log.push("get");
		return log.length;
	},
	set mark(value) {
		log.push("set " + value);
	}
};
let first = { __proto__: proto };
let second = { __proto__: proto };
let read = first.seen;
second.mark = read;
let shared = { count: 0 };
let holder = { shared: shared };
function bump(target) {
	target.count++;
}
bump(shared);
console.log(holder.shared.count, holder.shared === shared);
var moved = { value: 1 };
let kept = { moved: moved };
moved = { value: 2 };
console.log(kept.moved.value, log.join());
