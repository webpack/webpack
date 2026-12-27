var capture;
function values(p) {
	var a = p + 0,
		b = p + 10;
	capture = () => a;
	return [a, a, b, b].join();
}
console.log(values(1), capture());
