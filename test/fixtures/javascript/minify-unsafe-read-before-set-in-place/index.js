const log = [];
const attempt = (run) => {
	try {
		run();
	} catch (error) {
		log.push(error.name);
	}
};
attempt(() => {
	({
		read() {
			late;
		}
	}).read();
	let late = 0;
});
attempt(() => {
	(() => late)();
	log.push(1);
	let late = 0;
	log.push(late);
});
attempt(() => {
	new (function () {
		late;
	})();
	let late = 0;
});
attempt(() => {
	new (class {
		constructor() {
			late;
		}
	})();
	let late = 0;
});
attempt(() => {
	(() => {
		(() => {
			late;
		})();
	})();
	let late = 0;
});
attempt(() => {
	const later = () => late;
	let late = 5;
	log.push(later());
});
console.log(log.join());
