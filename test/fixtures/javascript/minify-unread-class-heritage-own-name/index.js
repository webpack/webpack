var log = [];
function run(C, use) {
	(class C extends (
		class {
			static {
				use(C);
			}
		}
	) {});
}
try {
	run(1, function (value) {
		log.push(value);
	});
} catch (error) {
	log.push(error.name);
}
console.log(log.join());
