function bytes(value) {
	return [(value >> 8) | 0, 0 | (value & 255), ~(value >> 1) | 0, (value << 2) ^ 0];
}
function unknown(value, shift) {
	return (value >> shift) | 0;
}
console.log(bytes(1000), unknown(1000, 2));
