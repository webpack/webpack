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

function whileUnder(limit) {
	var log = [], i = 0;
	while (i++ < limit) {
		var last = i;
		{
			var marker = "looped";
			log.push(marker);
		}
	}
	return [log, last, marker];
}

function declaratorOnly(values) {
	for (const value of values) {
		var last = value;
		{
			var limit = value;
		}
	}
	return [last, limit];
}

console.log(JSON.stringify(overValues([1, 2])));
console.log(JSON.stringify(until(3)));
console.log(JSON.stringify(keyed({ a: 1, b: 2 })));
console.log(JSON.stringify(whileUnder(2)));
console.log(JSON.stringify(declaratorOnly([1, 2])));
