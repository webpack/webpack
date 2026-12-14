export let value = 1;
export { value as alias };
export const read = () => value;
const events = [];
const before = read();
await Promise.resolve();
value = 2;
events.push(read());
const result = await (async () => {
	try { return value++; }
	finally { events.push(read()); }
})();
console.log(before, result, value, events.join("|"));
