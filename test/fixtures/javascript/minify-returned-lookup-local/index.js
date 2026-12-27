function lookup(record, lookupKey) {
	var result;
	if (lookupKey) {
		result = record.key;
		if (result == null) result = record.fallback;
	} else {
		result = record;
	}
	return result;
}
function observe(record, lookupKey) {
	var result;
	record.read = () => result;
	if (lookupKey) {
		result = record.key;
		if (result == null) result = record.fallback;
	} else {
		result = record;
	}
	return result;
}
function check(record, lookupKey) {
	console.log(lookup(record, lookupKey) === observe(record, lookupKey), observe(record, lookupKey) === record.read());
}
check({key: 0}, true);
check({key: null, fallback: 42}, true);
check({fallback: 1}, false);
