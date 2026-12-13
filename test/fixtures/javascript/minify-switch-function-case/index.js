var key = "call";
switch (1) {
	case function () {
		return 1;
	}[key]():
		console.log("matched");
		break;
	default:
		console.log("missed");
}
