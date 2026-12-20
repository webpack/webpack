var n = 0;
function f(z) {
	switch (z) {
		case 0:
			break;
		case 1:
			break;
		case 2: {
			while (n++ < 3);
			break;
		}
		break;
	}
}
f(2);
console.log(n);
