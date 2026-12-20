function zero() {
	return 0;
}
console.log((Infinity || zero).toString(), (1 ? Infinity : zero).toFixed(), (zero() || 3).toString());
