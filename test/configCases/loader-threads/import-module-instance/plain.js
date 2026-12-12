const plain = {
	map: new Map([["key", [1]]]),
	set: new Set([new Date(0), new Uint8Array(1), new TypeError("type"), /a/g])
};
plain.self = plain;

module.exports = plain;
