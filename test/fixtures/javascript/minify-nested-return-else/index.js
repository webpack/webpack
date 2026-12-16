function writeInteger(int) {
	if (int >= 0)
		if (int <= 0xffffffff) return this.u32(int);
		else if (int > -0x80000000) return this.n32(int);
}
var sink = {
	u32(value) { return "u32:" + typeof value; },
	n32(value) { return "n32:" + typeof value; }
};
for (var value of [0, 0xffffffff, 0x100000000, -0x80000000, NaN, Infinity]) {
	console.log(writeInteger.call(sink, value));
}
var reads = 0;
var changing = {
	valueOf() {
		console.log("convert", ++reads);
		return [1, 1e20, -1][reads - 1];
	}
};
console.log(writeInteger.call(sink, changing));
