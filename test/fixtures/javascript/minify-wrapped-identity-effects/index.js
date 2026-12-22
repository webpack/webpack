function identity(value) {
	return value;
}
function log(value) {
	console.log(value);
}
function create(value) {
	return function () {
		log(value);
	};
}
(/* @__PURE__ */ identity(function () {
	log("called");
}))();
/* @__PURE__ */ (0, identity)(log("effect"));
(/* @__PURE__ */ identity(create("plain")))();
(/* @__PURE__ */ identity?.(create("optional")))();
