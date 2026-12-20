/** @type {import("../../../../").RawLoaderDefinition<{ size: string }>} */
const loader = function () {
	const options = this.getOptions();
	return Buffer.alloc(+options.size).fill(0xa5);
};

loader.raw = true;

module.exports = loader;
