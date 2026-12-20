function flip(x) {
	return [(x ^ -1) | 0, (-1 ^ x) | 0];
}
console.log(flip(0), flip(1.5), flip(-2147483648));
