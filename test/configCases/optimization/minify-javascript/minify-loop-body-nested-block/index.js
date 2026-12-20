function overValues(values) {
	var log = [];
	for (const value of values) {
		var last = value;
		{
			var limit = 5;
			log.push(limit);
		}
	}
	return [log, last, limit];
}

function until(limit) {
	var log = [];
	for (var i = 0; i < limit; i++) {
		var last = i;
		{
			var step = 2;
			log.push(step);
		}
	}
	return [log, last, step];
}

function keyed(object) {
	var log = [];
	for (const key in object) {
		var last = key;
		{
			var marker = "seen";
			log.push(marker);
		}
	}
	return [log, last, marker];
}

it("should keep a loop body's braces around the statements a nested block places", () => {
	expect(overValues([1, 2])).toEqual([[5, 5], 2, 5]);
	expect(until(3)).toEqual([[2, 2, 2], 2, 2]);
	expect(keyed({ a: 1, b: 2 })).toEqual([["seen", "seen"], "b", "seen"]);
});
