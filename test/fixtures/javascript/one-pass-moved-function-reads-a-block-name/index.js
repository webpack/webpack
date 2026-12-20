var mk = function (tag) {
	return function (s) {
		return tag + ":" + s;
	};
};
function inCallback(items) {
	if (items.length) {
		const esc = mk("escaped");
		esc("warm");
		var fmt = function (s) {
			return esc(s) + esc("");
		};
		items.forEach(function (item) {
			const raw = mk("raw");
			raw("x");
			console.log(fmt(item), raw(item));
		});
	}
}
function inCatch(items) {
	if (items.length) {
		const esc = mk("escaped");
		esc("warm");
		var fmt = function (s) {
			return esc(s) + esc("");
		};
		try {
			throw mk("raw");
		} catch (raw) {
			console.log(fmt(items[0]), raw(items[0]));
		}
	}
}
function inBlock(items) {
	if (items.length) {
		const esc = mk("escaped");
		esc("warm");
		var fmt = function (s) {
			return esc(s) + esc("");
		};
		{
			const raw = mk("raw");
			raw("x");
			console.log(fmt(items[0]), raw(items[0]));
		}
	}
}
inCallback(["<b>"]);
inCatch(["<b>"]);
inBlock(["<b>"]);
