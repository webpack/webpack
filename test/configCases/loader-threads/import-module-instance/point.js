class Point {
	constructor(x) {
		this.x = x;
	}

	read() {
		return this.x;
	}
}

module.exports = { value: new Point(1), read: (value) => value.read() };
