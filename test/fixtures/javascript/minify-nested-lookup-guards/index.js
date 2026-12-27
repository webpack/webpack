function read(entry, key) {
	var value;
	if (!entry || entry.expired) return;
	if (!entry.cache) {
		entry.cache = {};
		if (entry.create) entry.create(entry.cache);
	}
	if (entry.active) {
		if (!entry.cache.active) entry.cache.active = {};
		entry.cache = entry.cache.active;
	}
	if (entry.access) entry.access(key);
	if (entry.alias) key = entry.alias;
	if (key) {
		value = entry.cache[key];
		if (value == null) value = entry.cache.default;
	} else {
		value = entry.cache;
	}
	return value;
}
var entry = {
	create(cache) {
		console.log("create cache");
		cache.default = 42;
		cache.zero = 0;
	},
	access(key) {
		console.log("cache access", key);
	}
};
console.log(read(entry, "absent"));
console.log(read(entry, "zero"));
console.log(read(entry) === entry.cache);
entry.active = true;
console.log(read(entry) === entry.cache);
