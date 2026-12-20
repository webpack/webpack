globalThis.reportMethodName = function (callback) {
	console.log(callback.name);
};
const helpers = { f: function () {} };
globalThis.reportMethodName(helpers.f);
console.log(helpers.f.name);
console.log(console.error.bind(console).name);
console.log([function () {}].toString().replace(/\s/g, ""));

try {
	Math.pow(2n, 3n);
	console.log("unexpected");
} catch (error) {
	console.log(error.name);
}
