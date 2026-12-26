const log = [];
function plain(value) {
	var local = !value;
	let nothing = void local;
	log.push(typeof nothing);
	local;
}
function inlined(value) {
	if (
		(() => {
			var local = !value;
			let nothing = void local;
			log.push(typeof nothing);
			local;
		})(value, 0)
	);
}
plain(1);
inlined(0);
console.log(log.join());
