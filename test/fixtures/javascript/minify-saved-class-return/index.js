const Child = (() => {
	console.log("init");
	let saved;
	let parent = Array;
	var Result = class extends parent {
		static {
			saved = this;
		}
		static {
			console.log("ready");
		}
	};
	return (Result = saved);
})();
console.log(new Child() instanceof Array, Child === Array);
