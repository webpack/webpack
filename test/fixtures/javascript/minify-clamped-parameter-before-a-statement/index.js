// A clamp printed as `&&` ends before a statement that joins no sequence.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function clamp(value) {
	return value - 10;
}
function destructures(value) {
	value = clamp(value);
	if (value < 0) {
		value = 5 + value;
		if (value < 0) value = 0;
	}
	let { constructor } = Object(value);
	return constructor.name + value;
}
function branches(value) {
	value = clamp(value);
	if (value < 0) {
		value = 5 + value;
		if (value < 0) value = 0;
	}
	if (value) for (var i = 0; i < 2; i++) hit(value);
	return value;
}
function loops(value) {
	value = clamp(value);
	if (value < 0) {
		value = 5 + value;
		if (value < 0) value = 0;
	}
	for (var i = 0; i < 2; i++) hit(value);
}
function cases(value) {
	switch (typeof value) {
		case "number":
			value = clamp(value);
			if (value < 0) {
				value = 5 + value;
				if (value < 0) value = 0;
			}
		case "string":
			for (var i = 0; i < 2; i++) hit(value);
	}
}
[1, 7, 12, 20].forEach(function (value) {
	log.push(String(destructures(value)));
	log.push(String(branches(value)));
	log.push(String(loops(value)));
	log.push(String(cases(value)));
});
console.log(log.join());
