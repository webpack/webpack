function nameOf(type) {
	switch (type.kind) {
		case 1:
			return nameOf(type.inner);
		case 2: {
			var lazy = type;
			var payload = lazy.payload;
			var init = lazy.init;
			try {
				return nameOf(init(payload));
			} catch (error) {
				return null;
			}
		}
	}
	return type.name || null;
}
console.log(nameOf({ kind: 2, payload: { name: "inner" }, init: (value) => value }));
console.log(nameOf({ kind: 1, inner: { name: "wrapped" } }));
