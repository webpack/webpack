var c = 0;
function bump() {
	c++;
	return 0;
}
for (var k in {}) {
	for (var b = 5; bump(), 0; );
}
if (c) {
	for (var d = 5; bump(), 0; );
} else console.log("else");
console.log(c);
