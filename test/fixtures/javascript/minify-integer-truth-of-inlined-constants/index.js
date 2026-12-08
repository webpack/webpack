var out = {};
var log = [];
function start(fiber) {
	log.push("start", fiber.mode);
}
function stop(fiber) {
	log.push("stop", fiber.mode);
}
(function () {
	var NoMode = 0;
	var ProfileMode = 8;
	var BigZero = 0n;
	var BigMode = 8n;
	function profiles(fiber) {
		if ((fiber.mode & ProfileMode) !== NoMode) {
			start(fiber);
		} else {
			stop(fiber);
		}
		return (fiber.lanes & ProfileMode) === NoMode;
	}
	function bigProfiles(fiber) {
		return (fiber.lanes & BigMode) === BigZero;
	}
	out.exports = { profiles: profiles, bigProfiles: bigProfiles };
})();
log.push(
	out.exports.profiles({ mode: 8, lanes: 0 }),
	out.exports.profiles({ mode: 1, lanes: 24 }),
	out.exports.bigProfiles({ lanes: 0n }),
	out.exports.bigProfiles({ lanes: 9n })
);
console.log(log.join());
