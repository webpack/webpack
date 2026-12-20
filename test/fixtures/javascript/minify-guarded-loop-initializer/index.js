function collect(start, end, include, round, skip) {
	let index = 0;
	if (include) {
		if (round) {
			console.log("first", start);
			if (start < 1) index++;
			if (skip(index)) index++;
		} else if (start < 1) index++;
	}
	for (; index < end; ++index) console.log("tick", index);
}

function adjust(start, end, round) {
	let value;
	if (start) value = start;
	else {
		value = end;
		if (round) value = Math.round(value);
		else value = Math.ceil(value);
	}
	return value;
}

for (const start of [0, 1]) {
	for (const include of [false, true]) {
		for (const round of [false, true]) {
			collect(start, 3, include, round, index => index === 1);
			console.log(adjust(start, 1.3, round));
		}
	}
}
