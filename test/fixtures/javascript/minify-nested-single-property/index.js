const settings = {
	unused: true,
	env: { FIRST: "one", SECOND: "two" }
};
console.log(Object.keys(settings.env).join(","));
settings.env.FIRST = "changed";
console.log(JSON.stringify(settings.env));
const data = { unused: 1, items: [1, 2] };
data.items.push(3);
console.log(data.items.join(","));
const shared = { env: { value: 1 }, other: { value: 2 } };
console.log(shared.env.value, shared.other.value);
const reassigned = { env: { value: 1 } };
reassigned.env = { value: 2 };
console.log(reassigned.env.value);
const escaped = { env: { value: 1 } };
globalThis.escaped = escaped;
console.log(globalThis.escaped === escaped, escaped.env.value);
const effects = {
	unused: console.log("effect"),
	env: { value: 1 }
};
console.log(JSON.stringify(effects.env));
