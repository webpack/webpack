function setUp(types, brands) {
	types.avc1 = [];
	if (typeof Uint8Array === "undefined") {
		return;
	}
	brands.push(new Uint8Array(types.avc1));
	brands.ready = true;
}
function setUpDefined(types, brands) {
	types.avc1 = [];
	if (typeof Uint8Array !== "undefined") {
		return;
	}
	brands.push(types.avc1);
	brands.ready = false;
}
module.exports = { setUp, setUpDefined };
