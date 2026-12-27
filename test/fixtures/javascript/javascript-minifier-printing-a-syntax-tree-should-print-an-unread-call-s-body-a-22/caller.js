function observer() {
	console.log(observer.caller === values);
	return 1;
}
function values(p) {
	var a = observer() + p,
		b = p + 10;
	return [a, a, b, b].join();
}
console.log(values(1));
