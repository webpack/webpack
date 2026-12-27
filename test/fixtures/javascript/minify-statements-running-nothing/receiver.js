globalThis.runReceiver = function (items, object, key, argument) {
	for (const item of items) {
		if (object[key()](argument(item))) continue;
		switch (void 0) {
			case 1:
				continue;
		}
	}
};
