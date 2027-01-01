const host = require("./consumers");

let warn;

const remoteLoaded = (async () => {
	await __webpack_init_sharing__("default");
	// The remote can't register its eager versions over already loaded ones
	await Promise.all(Object.keys(host).map((name) => host[name]()));
	const container = __non_webpack_require__("./remote.js");
	await container.init(__webpack_share_scopes__.default);
	return (await container.get("./consumers"))();
})();

beforeEach(() => {
	warn = jest.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => {
	warn.mockRestore();
});

for (const name of [
	"singleton",
	"singleton-version",
	"strict-singleton-version"
]) {
	it(`should use the loaded non-eager version for an eager "${name}"`, async () => {
		const { default: hostCopy } = await host[name]();
		const { default: remoteCopy } = await (await remoteLoaded)[name]();
		expect(remoteCopy).toBe(hostCopy);
		expect(warn).not.toHaveBeenCalled();
	});
}

for (const name of ["any", "version", "strict-version"]) {
	it(`should use the own eager version for an eager "${name}"`, async () => {
		const { default: hostCopy } = await host[name]();
		const { default: remoteCopy } = await (await remoteLoaded)[name]();
		expect(remoteCopy).toEqual(hostCopy);
		expect(remoteCopy).not.toBe(hostCopy);
		expect(warn).toHaveBeenCalledTimes(name === "version" ? 1 : 0);
	});
}
