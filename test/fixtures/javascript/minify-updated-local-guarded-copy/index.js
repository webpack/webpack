var count = 0, result = 0;

function copy(value) {
	if (value == 1) return;
	count++;
	if (value == 2) result = count;
}

copy(0);
copy(2);
console.log(count, result);

let conversions = 0;
copy({
	valueOf() {
		console.log("convert", ++conversions);
		return conversions === 1 ? 0 : 2;
	}
});
console.log(count, result);

try {
	copy({
		valueOf() {
			if (++conversions === 4) throw Error("stop");
			return 0;
		}
	});
} catch (error) {
	console.log(error.message, count, result);
}

copy(Symbol("value"));
console.log(count, result);
