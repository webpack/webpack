// A name read once prints its value in place: `true` as `!0` and `Infinity` as
// `1/0`, which a member, a call, `**` or a division around it would split.
const log = [];
const ten = Number(String(log.length)) + 10;
log.push(
	(() => {
		const value = true;
		return value.constructor.name;
	})()
);
log.push(
	(() => {
		const value = true;
		return value?.constructor.name;
	})()
);
log.push(
	(() => {
		const value = true;
		return typeof value[0];
	})()
);
log.push(
	(() => {
		const value = true;
		return new value.constructor() + 1;
	})()
);
log.push(
	(() => {
		const value = true;
		return value ** ten;
	})()
);
log.push(
	(() => {
		const value = true;
		return ten / value;
	})()
);
log.push(
	(() => {
		const value = true;
		return -value;
	})()
);
log.push(
	(() => {
		const value = false;
		return value.constructor.name;
	})()
);
log.push(
	(() => {
		const value = false;
		return value?.constructor.name;
	})()
);
log.push(
	(() => {
		const value = false;
		return typeof value[0];
	})()
);
log.push(
	(() => {
		const value = false;
		return new value.constructor() + 1;
	})()
);
log.push(
	(() => {
		const value = false;
		return value ** ten;
	})()
);
log.push(
	(() => {
		const value = false;
		return ten / value;
	})()
);
log.push(
	(() => {
		const value = false;
		return -value;
	})()
);
log.push(
	(() => {
		const value = Infinity;
		return value.constructor.name;
	})()
);
log.push(
	(() => {
		const value = Infinity;
		return typeof value[0];
	})()
);
log.push(
	(() => {
		const value = Infinity;
		return new value.constructor() + 1;
	})()
);
log.push(
	(() => {
		const value = Infinity;
		return value ** ten;
	})()
);
log.push(
	(() => {
		const value = Infinity;
		return ten / value;
	})()
);
log.push(
	(() => {
		const value = Infinity;
		return -value;
	})()
);
log.push(
	(() => {
		const value = -Infinity;
		return value.constructor.name;
	})()
);
log.push(
	(() => {
		const value = -Infinity;
		return typeof value[0];
	})()
);
log.push(
	(() => {
		const value = -Infinity;
		return new value.constructor() + 1;
	})()
);
log.push(
	(() => {
		const value = -Infinity;
		return value ** ten;
	})()
);
log.push(
	(() => {
		const value = -Infinity;
		return ten / value;
	})()
);
log.push(
	(() => {
		const value = -Infinity;
		return -value;
	})()
);
log.push(
	(() => {
		const value = Number.POSITIVE_INFINITY;
		return value.constructor.name;
	})()
);
log.push(
	(() => {
		const value = Number.POSITIVE_INFINITY;
		return typeof value[0];
	})()
);
log.push(
	(() => {
		const value = Number.POSITIVE_INFINITY;
		return new value.constructor() + 1;
	})()
);
log.push(
	(() => {
		const value = Number.POSITIVE_INFINITY;
		return value ** ten;
	})()
);
log.push(
	(() => {
		const value = Number.POSITIVE_INFINITY;
		return ten / value;
	})()
);
log.push(
	(() => {
		const value = Number.POSITIVE_INFINITY;
		return -value;
	})()
);
log.push(
	(() => {
		const value = 1e999;
		return value.constructor.name;
	})()
);
log.push(
	(() => {
		const value = 1e999;
		return typeof value[0];
	})()
);
log.push(
	(() => {
		const value = 1e999;
		return new value.constructor() + 1;
	})()
);
log.push(
	(() => {
		const value = 1e999;
		return value ** ten;
	})()
);
log.push(
	(() => {
		const value = 1e999;
		return ten / value;
	})()
);
log.push(
	(() => {
		const value = 1e999;
		return -value;
	})()
);
log.push(
	(() => {
		const value = true;
		return (value || 1).constructor.name;
	})()
);
console.log(log.join());
