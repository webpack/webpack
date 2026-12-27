function visit(keys, entries, enabled) {
	for (const key of keys) {
		if (available(key)) console.log("available", key);
	}
	function available(key) {
		return enabled && entries[key].value !== undefined;
	}
}
visit(["a", "b"], { a: { value: 1 }, b: {} }, true);
visit(["missing"], {}, false);
