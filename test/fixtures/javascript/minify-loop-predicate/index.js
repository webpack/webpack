function select(values, allowed) {
	for (const key of values) {
		if (accept(key)) console.log("match", key);
	}
	function accept(name) {
		return allowed.enabled && allowed.keys[name] !== undefined;
	}
}

function skipWrites(values) {
	for (const key of values) {
		if (update(key)) console.log("original", key);
	}
	function update(name) {
		return ++name > 1;
	}
}

function skipEffects() {
	for (let index = 0; index < 2; index++) {
		if (accept(console.log(index))) console.log("effect");
	}
	function accept(value) {
		return value === undefined;
	}
}

select(["a", "b"], { enabled: true, keys: { b: 1 } });
select(["a", "b"], { enabled: false, get keys() { throw Error(); } });
skipWrites([0, 1]);
skipEffects();
