const setEnabled = (id, enabled) => {
	const item = globalThis.items.get(id);
	if (item) item.enabled = enabled;
};

globalThis.onEnable = (event, id, enabled) => {
	setEnabled(id, enabled);
};

it("preserves both names when a moved function declares a local", () => {
	const item = { enabled: false };
	globalThis.items = new Map([[1, item]]);
	try {
		globalThis.onEnable(null, 1, true);
		expect(item.enabled).toBe(true);
		globalThis.onEnable(null, 1, false);
		expect(item.enabled).toBe(false);
	} finally {
		delete globalThis.items;
		delete globalThis.onEnable;
	}
});
