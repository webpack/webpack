function heritage(a, b) {
	a ? 0 : b ? class extends [void 0][0] {} : 0;
}

function key(a, b) {
	a ? 0 : b ? class { static ["prototype"]() {} } : 0;
}

for (var invoke of [() => heritage(false, true), () => key(false, true)]) {
	try {
		invoke();
	} catch (error) {
		console.log(error.name);
	}
}
heritage(true, true);
key(false, false);
