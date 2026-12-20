var seen = [];
for (var k in { a: 1, b: 2 }) {
	var first = seen.push(k);
	{
		var second = 5;
		break;
	}
}
console.log(seen, first, second);
