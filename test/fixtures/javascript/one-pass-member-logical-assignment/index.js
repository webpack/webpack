function defaults(options) {
	if (!options.name) options.name = "anonymous";
	if (options.list == null) options.list = [];
	if (options.flag) options.flag = "on";
	return options;
}
function cached(cache, key) {
	return cache.store || (cache.store = { key: key });
}
var counter = {
	reads: 0,
	get value() {
		this.reads++;
		return 0;
	},
	set value(v) {}
};
function accessor() {
	if (!counter.value) counter.value = 1;
	return counter.reads;
}
var cache = {};
cached(cache, 1);
console.log(
	defaults({ flag: 1 }),
	defaults({ name: "x", list: [1] }),
	cached(cache, 2),
	accessor()
);
