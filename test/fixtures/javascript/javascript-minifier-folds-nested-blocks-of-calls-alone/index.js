const run = name => console.log(name);

(() => {
	(() => {
		const unread = 1;
		(() => {
			let other = 2;
			run("inner");
		})();
		run("middle");
	})();
	run("outer");
})();
(() => {
	const kept = Math.random();
	run(typeof kept);
	run(typeof kept);
})();
