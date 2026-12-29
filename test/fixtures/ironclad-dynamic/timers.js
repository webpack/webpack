"use strict";

exports.order = () =>
	new Promise((resolve) => {
		const log = [];
		setTimeout((a, b) => log.push(["second", a, b]), 20, 1, 2);
		setTimeout(() => {
			log.push("first");
			Promise.resolve().then(() => log.push("job"));
		}, 1);
		const cleared = setTimeout(() => log.push("cleared"), 5);
		clearTimeout(cleared);
		let turns = 0;
		const interval = setInterval(() => {
			log.push(["turn", ++turns]);
			if (turns === 3) {
				clearInterval(interval);
				resolve(log);
			}
		}, 40);
		log.push("now");
	});
