const log = [];
const make = (size) => ({
	size,
	shrink() {
		this.size--;
	}
});
function measured(value) {
	const list = make(value);
	for (; list.size > 1; ) list.shrink();
	return list.size;
}
function measure(value) {
	log.push(value);
	return measured(value + 1);
}
function guarded(value) {
	if (value) {
		return (function (inner) {
			const list = make(inner);
			if (list.size > 3) return "big";
			list.shrink();
			return list.size;
		})(value);
	}
	return "none";
}
function sameName(value) {
	const inner = 5;
	log.push(inner);
	return (function (value) {
		const inner = value * 2;
		log.push(inner);
		return () => inner + value;
	})(value);
}
const arrow = (value) => {
	log.push(value);
	return (() => {
		const twice = value * 2;
		log.push(twice);
		return twice + 1;
	})();
};
function looped(value) {
	for (let i = 0; i < 3; i++) {
		if (i === value) {
			return (function (index) {
				const next = index + 1;
				log.push(next);
				return next;
			})(i);
		}
	}
	return -1;
}
function falls(value) {
	return (function (inner) {
		const next = inner + 1;
		if (next > 2) return next;
		log.push(next);
	})(value);
}
function own() {
	return (function () {
		const sloppy = typeof this;
		log.push(sloppy, arguments.length);
		return sloppy;
	})();
}
function caught(value) {
	try {
		return (function (inner) {
			const next = inner + 1;
			if (next) throw next;
			return next;
		})(value);
	} catch (error) {
		return error;
	}
}
log.push(measure(2), measure(3), guarded(0), guarded(2), guarded(5));
log.push(sameName(1)(), sameName(2)(), arrow(3), arrow(4));
log.push(looped(1), looped(7), falls(1), falls(4), own.call(1), caught(1));
console.log(log.join());
