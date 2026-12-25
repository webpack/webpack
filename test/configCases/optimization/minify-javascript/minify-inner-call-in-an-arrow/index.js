import library from "./wrapper";

const local = (() => {
	const api = { inner: { name: "local" } };
	(() => {
		var inner = api.inner;
		api.names = [inner.name, inner.name];
	})();
	return api;
})();

const seen = [];

!(function () {
	var app = { name: "unread" };
	seen.push(app.name);
	return !0;
})();

it("should run an inner call declaring a local in a function called in place", () => {
	expect(library).toEqual({ tags: { width: 256 }, name: "tag256", size: 512 });
	expect(local.names).toEqual(["local", "local"]);
});

it("should run a function called in place whose value nothing reads", () => {
	expect(seen).toEqual(["unread"]);
});
