(() => {
	const calls = [];
	const read = (name, value) => (calls.push(name), value);
	read("a", 1) < read("b", 2);
	read("c", 3) >= 4;
	try {
		missing <= 1;
	} catch (error) {
		calls.push(error.name);
	}
	console.log(calls.join());
})();
