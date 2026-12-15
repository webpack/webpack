function visit(items) {
	var entry, record;
	for (let index = 0; index < items.length; index++) {
		entry = items[index];
		record = { log: [] };
		if (typeof entry === "string") {
			record.name = entry;
		} else if (entry.name) {
			record.log.push("object");
			record.name = entry.name;
		} else {
			continue;
		}
		if (!record.type) {
			if (record.name.startsWith("a")) {
				record.type = "starts";
			} else {
				if (!record.log.push("other")) {}
				record.type = "ends";
			}
		}
		console.log(record.name, record.type, record.log.join(","));
	}
}
visit(["abc", "bbb", {}, { get name() { console.log("read"); return "xyz"; } }]);
