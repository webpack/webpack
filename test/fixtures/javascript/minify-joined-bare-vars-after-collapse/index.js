function choose(source) {
	var kept = source.keep;
	console.log(kept);
	var inverted = !source.enabled;
	var use = !inverted && source.other;
	var result;
	if (use) {
		result = source.proxy;
		result.value = 1;
	} else {
		result = source.fallback;
	}
	console.log(kept, result.value);
}
choose({ keep: "first", enabled: true, other: 1, proxy: {}, fallback: { value: 2 } });
choose({ keep: "second", enabled: false, other: 1, proxy: {}, fallback: { value: 3 } });
