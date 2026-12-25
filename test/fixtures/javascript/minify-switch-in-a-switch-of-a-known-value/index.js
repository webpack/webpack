const log = [];
function falls(count) {
	switch (2) {
		case 2:
			const unread = 0;
		default:
			switch (count) {
				case 0:
					log.push("zero");
				default:
					--count;
			}
	}
	return count;
}
function scoped(count) {
	switch (2) {
		case 2:
			const list = [count];
			list.push(list.length);
			log.push(list);
		default:
			switch (count) {
				case 0:
					log.push("zero");
				default:
					log.push("rest");
			}
	}
}
console.log(falls(0), falls(3));
scoped(0);
scoped(1);
console.log(log.join());
function leaves(value, call) {
	switch (2) {
		case 2:
			const unread = 1;
			if (value)
				switch (1) {
					case 1:
					default:
						return "left";
				}
			else call();
		default:
	}
	return "stayed";
}
console.log(leaves(1), leaves(0, () => console.log("called")));
