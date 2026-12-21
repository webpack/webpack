function flags(start, end, mask) {
	return mask & ((start <= 0 ? 1 : 0) | (end >= 4 ? 2 : 0));
}
console.log(flags(0, 5, 3), flags(1, 3, 1), flags(-1, 5, 2));
