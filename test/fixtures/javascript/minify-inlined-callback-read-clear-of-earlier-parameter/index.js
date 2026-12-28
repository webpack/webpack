function limit(event, fields, modifier) {
	return [modifier(event), fields.length].join();
}

globalThis.run = (event, beforeSend, context) =>
	limit(event, globalThis.fields, (value) => beforeSend(value, context));

globalThis.fields = ["a"];
console.log(globalThis.run(1, (value, context) => value + context, 2));
