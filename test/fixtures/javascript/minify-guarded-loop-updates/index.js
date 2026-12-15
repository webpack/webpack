function merge(items, enabled, pending, report) {
	var entry, key, found, result = 0;
	for (let index = 0; index < items.length; index++) {
		entry = items[index];
		key = entry.id;
		if (found = pending[key]) {
			if (enabled) found.count = 0;
			if (report) {
				found.count += 1;
				if (entry.active) found.active = true;
				report(found.count);
			}
			result += found.count;
		}
		if (report) report(key);
	}
	if (enabled && items.length) {
		if (report) result = 1;
		result += items.length;
		if (result > 1) report && report(result);
	}
	return result;
}
for (const enabled of [false, true]) {
	const entries = [{ id: "a", active: true }, { id: "b" }];
	console.log(merge(entries, enabled, { a: { count: 2 } }, console.log));
	console.log(merge(entries, enabled, {}, null));
}
