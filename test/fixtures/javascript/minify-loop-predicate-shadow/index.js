function visit(entries) {
	for (const key of ["key"]) {
		if (available(key)) console.log(key);
		const entries = {};
		console.log(entries[key]);
	}
	function available(key) {
		return entries && entries[key] !== undefined;
	}
}
visit({ key: 42 });
