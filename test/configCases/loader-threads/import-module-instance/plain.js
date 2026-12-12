const plain = Object.create(null);
plain.map = new Map([["key", [1]]]);
plain.set = new Set([new Date(0), new Uint8Array(1), new TypeError("type")]);
plain.self = plain;

module.exports = plain;
