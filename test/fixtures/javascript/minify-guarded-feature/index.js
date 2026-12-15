function lookup(entry, table) {
	var result, key, callback;
	if (!entry) {
	} else {
		result = entry.cached;
		if (result === undefined) {
			key = entry.key;
			if (key) result = table[key];
			callback = entry.callback;
			if (callback && (!key || result)) result = callback(result);
			entry.cached = result;
		}
	}
	return result;
}
const table = {
	get value() {
		console.log("get");
		return 42;
	}
};
for (const key of [null, "absent", "value"]) {
	const entry = { key, callback: (item) => item || "fallback" };
	console.log(lookup(entry, table), lookup(entry, table));
}
console.log(lookup(null, table));
