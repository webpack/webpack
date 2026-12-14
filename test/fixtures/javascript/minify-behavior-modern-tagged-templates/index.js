let previous;
const events = [];
const holder = {
	value: 4,
	tag(strings, value) {
		events.push(this === holder, Object.isFrozen(strings), Object.isFrozen(strings.raw));
		events.push(strings[0], strings.raw[0], value);
		const same = strings === previous;
		previous = strings;
		return same;
	}
};
function site(value) { return holder.tag`a\n${value}b`; }
console.log(site(1), site(2));
function invalid(strings) { console.log(strings[0] === undefined, strings.raw[0]); }
invalid`\unicode`;
console.log(events.join("|"));
