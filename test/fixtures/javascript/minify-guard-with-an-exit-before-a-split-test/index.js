const log = [];
const call = (value) => log.push(value);
function each(list, holder) {
	for (const item of list) {
		if (item) {
			call(item);
			continue;
		} else if (holder.value || 1) call("else");
	}
}
function once(skip, holder) {
	if (skip) {
		call("skip");
		return;
	}
	if (holder.value || 1) {
		inner("first");
		call("second");
	}
	function inner(value) {
		call(value);
		return inner;
	}
}
function nullish(list) {
	for (const item of list) {
		if (item == null) {
			call("null");
			continue;
		} else if (!item) call("falsy");
	}
}
nullish([null, 0, 1]);
const holder = {
	get value() {
		call("read");
	}
};
each([1, 0, 2], holder);
once(1, holder);
once(0, holder);
console.log(log.join());
function labeled(skip, list) {
	label: {
		if (skip) {
			call("labeled");
			return;
		}
	}
	for (const key in list) call(key);
}
labeled(1, { a: 1 });
labeled(0, { b: 1 });
console.log(log.length, log[log.length - 1]);
