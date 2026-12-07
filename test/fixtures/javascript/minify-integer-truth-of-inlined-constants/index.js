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
	module.exports = { profiles: profiles, bigProfiles: bigProfiles };
})();
