function read(flag) {
	switch (flag) {
		case null:
			return "none";
		default:
			if (flag) return "outer";
			else {
				let value = String(flag);
				console.log(value, value);
				return value;
			}
	}
}
console.log(read(true), read(false));
