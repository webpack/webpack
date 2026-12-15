function visit(first, blocked, object) {
	if (first) console.log("first");
	else if (!blocked && object.value !== false) object.value = true;
}
const object = {
	get value() { console.log("get"); return this.enabled; },
	set value(value) { console.log("set", value); }
};
for (const first of [true, false]) {
	for (const blocked of [true, false]) {
		for (const enabled of [true, false]) {
			object.enabled = enabled;
			visit(first, blocked, object);
		}
	}
}
