(() => {
	const reads = [];
	const Base = new Proxy(function () {}, {
		get(target, key) {
			reads.push(String(key));
			return target[key];
		}
	});
	(function (Heritage) {
		(class extends Heritage {});
	})(Base);
	console.log(reads.join());
})();
