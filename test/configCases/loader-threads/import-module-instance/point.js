class Point {
	constructor(x) {
		this.x = x;
	}

	read() {
		return this.x;
	}
}

module.exports = { point: new Point(1) };
