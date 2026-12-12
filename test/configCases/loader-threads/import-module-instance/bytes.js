module.exports = {
	value: new Set([new Map([["bytes", Buffer.from("bytes")]])]),
	read: (value) => Buffer.isBuffer([...value][0].get("bytes"))
};
