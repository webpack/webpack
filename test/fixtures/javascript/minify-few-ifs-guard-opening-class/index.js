var log = [];
function made(x) {
	if (
		!class {
			static get x() {
				return x;
			}
		}.x
	)
		return;
	log.push("made");
}
made(0);
made(1);
console.log(log.join());
