var x = { value: 8 };
var d = 1;
switch (d) {
	case 1:
		x.value >>= 1;
}
switch (d) {
	case 1:
		x.value <<= 3;
}
switch (d) {
	case 1:
		x.value >>>= 2;
}
switch (d) {
	case 2:
		break;
	default:
		x.value >>= 1;
}
console.log(x.value);
