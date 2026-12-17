var log = [];
function x(value) {
	log.push("x" + value);
}
function t(value) {
	log.push(value);
	return value;
}
function run(i) {
	log.push("run");
	if (t(i & 1)) x(1);
	else if (t(i & 2)) x(1);
	log.push("two");
	if (t(i & 1)) x(2);
	else if (t(i & 2)) x(2);
	else if (t(i & 4)) x(2);
	log.push("three");
	if (t(i & 1)) x(3);
	else if (t(i & 2) || t(i & 4)) x(3);
	log.push("or");
	if (t(i & 1)) x("other");
	else if (t(i & 2)) x(4);
	else if (t(i & 4)) x(4);
	log.push("tail");
}
for (var i = 0; i < 8; i++) run(i);
console.log(log.join());
