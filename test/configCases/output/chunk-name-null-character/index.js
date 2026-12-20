const load = () => import(/* webpackChunkName: "a\u0000b" */ "./lazy");

it("should report a chunk whose name holds a null character", () => {
	expect(typeof load).toBe("function");
});
