const log = [];
const call = (value) => log.push(value);
function chosen(skip, ends) {
	if (skip) return;
	if (ends) {
		return 1;
	} else {
		1;
		call("alternate");
	}
}
function read(skip, ends, holder) {
	if (skip) return;
	if (ends) {
		return 1;
	} else {
		1;
		holder.value;
	}
}
function listed(list, kind) {
	for (const item of list) {
		if (item) continue;
		switch (kind) {
			case 1:
				return 1;
				break;
			default:
				if (1) {
					1;
					holder.value;
				}
				return 2;
		}
	}
}
const holder = { get value() { return call("read"); } };
console.log(chosen(1, 0), chosen(0, 1), chosen(0, 0));
console.log(read(1, 0, holder), read(0, 1, holder), read(0, 0, holder));
console.log(listed([1, 0], 1), listed([1, 0], 2), listed([1], 2));
console.log(log.join());
