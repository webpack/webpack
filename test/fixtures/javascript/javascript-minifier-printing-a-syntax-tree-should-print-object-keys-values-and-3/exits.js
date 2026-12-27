var trace = [];
var value = new Proxy(
	{ a: 1 },
	{
		ownKeys: function () {
			trace.push("keys");
			return ["a"];
		},
		getOwnPropertyDescriptor: function () {
			trace.push("descriptor");
			return { configurable: true, enumerable: true };
		},
		get: function () {
			trace.push("get");
			return 2;
		}
	}
);
console.log("proxy", Object.keys({ ...value }).join());
try {
	console.log(
		Object.keys({
			...new Proxy(
				{},
				{
					ownKeys: function () {
						throw new Error("authored key failure");
					}
				}
			)
		}).join()
	);
} catch (error) {
	console.log("authored", error.message);
}
try {
	console.log(Object.keys(null).join());
} catch (error) {
	console.log("native", error.name);
}
console.log("trace", trace.join("|"));
