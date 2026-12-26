const log = [];
const call = (value) => (log.push(value), value);
function block(holder, start) {
	{
		let own = holder.value;
		call(own);
		(() => {
			var count = start;
			call(++count);
		})();
	}
}
function deeper(holder, start) {
	{
		let own = holder.value;
		{
			let inner = start;
			call([own, inner, inner].join(""));
			(() => {
				var count = start,
					other = own;
				call([++count, --other].join(""));
			})();
		}
	}
}
block({ value: 5 }, 1);
deeper({ value: 6 }, 2);
console.log(log.join());
