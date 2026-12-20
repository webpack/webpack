function chained(target) {
	var value = target.x,
		member = value != null ? value.y : void 0;
	return member;
}
console.log(chained({ x: { y: 1 } }), chained({ x: null }), chained({}));
