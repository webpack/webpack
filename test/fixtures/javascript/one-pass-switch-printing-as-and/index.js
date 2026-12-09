var log = [];
function t(v) {
	log.push(v);
	return v;
}
switch (t(1)) {
	case 1:
		log.push("one");
}
log.push("between");
switch (2) {
	case t(6) || 2:
		log.push("or");
}
switch (t(3)) {
	case 3:
		log.push("three");
		break;
}
console.log(log.join());
