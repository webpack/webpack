const strundefined = "undefined";
const kind = "object";
export function offset(elem) {
	var box = { top: 0 };
	if (typeof elem.getBoundingClientRect !== strundefined) {
		box = elem.getBoundingClientRect();
	}
	return [box.top, typeof elem === kind];
}
console.log(
	offset({ getBoundingClientRect: () => ({ top: 2 }) }),
	offset({})
);
