function pick(skip, payload) {
	if (!skip) {
		var option = payload.option;
		if (!option) return true;
		if (option.enabled) return true;
		return option.value;
	}
	return 7;
}

function pickLonger(skip, payload) {
	if (!skip) {
		var option = payload.option;
		if (!option) return "missing";
		if (option.enabled) return "missing";
		if (option.hidden) return "missing";
		return option.value;
	}
	return "skipped";
}

function check(skip, payload) {
	if (!skip) {
		var option = payload.option;
		if (!option) throw new Error("bad");
		if (option.enabled) throw new Error("bad");
		throw option.value;
	}
	return "skipped";
}

var log = [];
var payloads = [
	{ option: null },
	{ option: { enabled: true } },
	{ option: { enabled: false, hidden: true, value: "other" } },
	{ option: { enabled: false, value: "value" } }
];
for (var i = 0; i < payloads.length; i++) {
	log.push(pick(true, payloads[i]), pick(false, payloads[i]));
	log.push(pickLonger(true, payloads[i]), pickLonger(false, payloads[i]));
	log.push(check(true, payloads[i]));
	try {
		check(false, payloads[i]);
	} catch (e) {
		log.push(e instanceof Error ? e.message : e);
	}
}
console.log(log.join(","));
