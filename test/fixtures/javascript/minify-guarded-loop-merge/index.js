function merge(target, records, deep) {
	var start = 0, value, previous, copied;
	if (typeof target === "boolean") {
		deep = target;
		target = {};
		start = 1;
	}
	if (typeof target !== "object" && !deep) target = {};
	if (records.length === start) {
		target = {};
		--start;
	}
	for (; start < records.length; start++) {
		if (records[start] != null) {
			for (const name in records[start]) {
				previous = target[name];
				value = records[start][name];
				if (target === value) continue;
				if (deep && value) {
					if (previous) {
						console.log("previous");
						copied = previous + value;
					} else {
						copied = value;
					}
					target[name] = copied;
				} else if (value !== undefined) {
					target[name] = value;
				}
			}
		}
	}
	return target;
}
const target = { a: 1 };
console.log(merge(target, [{a:2,b:target,c:0}], true));
console.log(merge(true, [null, {a:2}], false));
console.log(merge(42, [{a:2}], false));
console.log(merge({}, [], true));
