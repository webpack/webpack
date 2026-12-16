function fill(cache, key, source, log) {
	var record;
	if (!cache[key]) {
		record = {};
		if (source.name) record.name = source.name;
		if (source.label) record.label = source.label;
		cache[key] = record;
		if (log) {
			console.log("added");
			console.log(record.name);
		}
	}
	return cache[key];
}
const cache = {};
for (const key of ["a", "a", "b"]) {
	console.log(fill(cache, key, {
		get name() {
			console.log("read");
			return key;
		},
		label: key === "a"
	}, key === "a"));
}
