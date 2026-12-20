function defaults(options, fallback) {
	options.level || (options.level = fallback);
	options.name ?? (options.name = "anonymous");
	options["mode"] && (options["mode"] = "strict");
	return options;
}
function first(value, fallback) {
	value || (value = fallback);
	return value;
}
console.log(defaults({ mode: "loose" }, 2), first(0, 3));
