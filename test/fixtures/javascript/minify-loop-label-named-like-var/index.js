var seen = [];
function last(object) {
	var key;
	key: inner: for (key in object) seen.push(key);
	return key;
}
function broken(object) {
	var other;
	other: for (other in object) {
		for (;;) break other;
	}
	return other;
}
console.log(last({ a: 1, b: 2 }), broken({ c: 3 }), seen.join());
