// cspell:ignore ripemd
// `crypto`: every hash there is here, and what is built on them.
const crypto = require("crypto");
const { pipeline } = require("stream/promises");

const NAMES = [
	"md5",
	"sha1",
	"sha224",
	"sha256",
	"sha384",
	"sha512",
	"ripemd160",
	"RSA-SHA256",
	"SHA-512"
];

exports.hashes = () =>
	NAMES.map((name) =>
		[0, 1, 55, 56, 64, 111, 112, 128, 1000].map((length) =>
			crypto
				.createHash(name)
				.update("é".repeat(length >> 1))
				.update(Buffer.alloc(length % 2, 1))
				.digest(length % 2 ? "hex" : "base64")
		)
	);

exports.keys = () =>
	NAMES.map((name) => [
		crypto.createHmac(name, "key").update("text").digest("hex"),
		crypto.createHmac(name, Buffer.alloc(200, 3)).digest("base64url"),
		crypto.pbkdf2Sync("password", "salt", 3, 70, name).toString("hex")
	]);

exports.isAStream = async () => {
	const hash = crypto.createHash("sha256");
	await pipeline(["a", "b"], hash);
	const copied = crypto.createHash("sha1").update("a");
	const copy = copied.copy().update("b").digest("hex");
	return [
		hash.read().toString("hex"),
		copy,
		copied.digest("hex"),
		crypto.hash("md5", "x")
	];
};

exports.tellsWhatIsWrong = () => {
	const used = crypto.createHash("md5");
	used.digest();
	return [
		() => used.update("a"),
		() => used.digest(),
		() => crypto.createHash(5),
		() => crypto.createHash("md4"),
		() => crypto.createHash("md5").update(5),
		() => crypto.createHmac("nope", "a"),
		() => crypto.createHmac("md5"),
		() => crypto.pbkdf2Sync("a", "b", 0, 1, "md5"),
		() => crypto.timingSafeEqual(Buffer.from("a"), Buffer.from("ab")),
		() => crypto.timingSafeEqual(Buffer.from("a"), Buffer.from("a")),
		() => crypto.timingSafeEqual(Buffer.from("a"), Buffer.from("b"))
	].map((run) => {
		try {
			return run();
		} catch (error) {
			return [error.name, error.message, error.code];
		}
	});
};

exports.isRandom = async () => {
	const bytes = await new Promise((resolve) => {
		crypto.randomBytes(8, (_error, made) => resolve(made));
	});
	const filled = crypto.randomFillSync(Buffer.alloc(40), 30);
	return [
		bytes.length,
		filled.subarray(0, 30).equals(Buffer.alloc(30)),
		crypto.randomInt(3) < 3,
		/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/.test(
			crypto.randomUUID()
		)
	];
};
