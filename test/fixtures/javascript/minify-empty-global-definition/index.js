globalThis.isDevMode = function () {};

if (isDevMode()) console.log("unexpected");
console.log(typeof isDevMode);

globalThis.check = function (isDevMode) {
	if (isDevMode()) console.log("local");
};
globalThis.check(() => true);

isDevMode(console.log("argument"));
