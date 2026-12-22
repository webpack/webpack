function identity(value) {
	return value;
}
function invoke() {
	console.log("called");
}
(/* @__PURE__ */ identity(invoke))();
(/* @__PURE__ */ identity?.(invoke))();
let maybe = null;
try {
	(maybe?.(invoke))();
} catch (error) {
	console.log(error.name);
}
