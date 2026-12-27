function complete(flag) {
	return flag ? void 5 : void 0;
}
console.log(complete(1), complete(0));
console.log(
	globalThis.diagnostic.message,
	globalThis.diagnostic.stack,
	globalThis.diagnostic.name
);
