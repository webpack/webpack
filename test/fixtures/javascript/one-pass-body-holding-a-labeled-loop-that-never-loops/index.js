var c = 0;
function bump() {
	c++;
	return 0;
}
for (var k in {}) {
	L: for (var b = 5; bump(), 0; );
}
console.log(c);
