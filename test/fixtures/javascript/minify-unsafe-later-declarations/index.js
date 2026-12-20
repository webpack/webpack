(function () {
	const createConfig = (config) => ({ ids: lookup(config), size: config.size });
	const lookup = (config) => {
		const result = Object.create(null);
		const groups = config.groups;
		if (groups) for (let i = 0; i < groups.length; i++) result[groups[i]] = true;
		return result;
	};
	globalThis.createConfig = createConfig;
	const early = () => later;
	try {
		early();
	} catch (error) {
		console.log(error instanceof ReferenceError);
	}
	const later = 1;
	console.log(early());
})();
