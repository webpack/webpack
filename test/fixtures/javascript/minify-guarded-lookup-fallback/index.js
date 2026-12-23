function read(record, name, lookup) {
	var result;
	if (!record) return;
	if (record.disabled) return;
	if (!name) lookup = false;
	if (record.defaultKey) name = record.defaultKey;
	if (record.normalize) name = record.normalize(name);
	if (record.onRead) record.onRead(name);
	if (lookup) {
		result = record[name];
		if (result == null) result = record.fallback;
	} else {
		result = record;
	}
	return result;
}
const data = {
	get key() {
		console.log("read");
		return null;
	},
	get fallback() {
		console.log("fallback");
		return 7;
	},
	zero: 0
};
console.log(read(data, "key", true), read(data, "zero", true), read(data, "", false) === data);
