var seen = [];
function f() {
	seen.push(1);
}
function g(x) {
	if (x)
		switch ("bar") {
			default:
			case 0:
				break;
			case 1:
				break;
				{
					var q = f();
				}
		}
	return (q = 0);
}
function h(x) {
	switch (x) {
		case 0:
			seen.push(2);
			break;
		case 1:
			break;
			var r;
			f();
	}
	return r;
}
console.log(g(1), h(0), h(1), seen);
