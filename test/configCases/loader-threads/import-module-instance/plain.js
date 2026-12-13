const error = new TypeError("type");
// JavaScriptCore adds position properties a clone drops; keep the error plain
for (const key of Object.getOwnPropertyNames(error)) {
	if (key !== "message" && key !== "stack") delete error[key];
}

const plain = {
	map: new Map([["key", [1]]]),
	set: new Set([new Date(0), new Uint8Array(1), error, /a/g])
};
plain.self = plain;

module.exports = plain;
