globalThis.runPlacement = function (handler, fn, object) {
	try {
		handler(!fn());
	} catch (error) {
		console.log("handler", error.name, error.message);
	}
	if (typeof handler === "function") handler((!fn(), 0));
	console.log("used", !fn() ? 1 : 0, !fn() + 1, typeof !fn());
	const holder = { value: !fn() };
	console.log("object", holder.value, object.method(!fn()));
	return !fn();
};
