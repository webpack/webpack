const none = null;
const log = [];
const read = (value) => {
	log.push("read");
	return value;
};
const holder = { inner: { leaf: 1, call: () => 2 }, call: null };

// An optional link after the parentheses reads on as one chain.
log.push((read(none)?.inner)?.leaf, (read(holder)?.inner)?.["leaf"]);
log.push((read(holder)?.call)?.(read(1)));

// A plain one after them throws where the chain gives nothing.
for (const run of [
	() => (read(none)?.inner).leaf,
	() => (read(none)?.inner)(),
	() => (read(holder)?.call)(read(2)),
	() => (read(holder)?.inner).leaf
]) {
	try {
		log.push(run());
	} catch (error) {
		log.push(error.name);
	}
}

console.log(log.join());
