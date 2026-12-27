// The `switch` a guard comes before runs nothing.
export function guarded(items, skips) {
	for (const item of items) {
		if (skips(item)) continue;
		switch (void 0) {
			case 1:
				continue;
		}
	}
}
// The one call of the program runs nothing.
!(function () {
	var a;
	if ((a = 2)) {
	}
})();
console.log("after");

for (const callback of [void 0, null, 2]) {
	try {
		guarded([1], callback);
	} catch (error) {
		console.log("caught", error.name, error.message);
	}
}
