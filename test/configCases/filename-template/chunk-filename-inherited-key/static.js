it("should not read an inherited key as a chunk with a static url", async () => {
	// the group of `plain-*` chunks is checked before this one's
	const ID = "static-one";
	expect(__webpack_get_script_filename__(ID)).toBe(`${ID}.static.js`);
	Object.prototype[ID] = 1;
	try {
		expect(__webpack_get_script_filename__(ID)).toBe(`${ID}.static.js`);
	} finally {
		delete Object.prototype[ID];
	}
	expect((await import(/* webpackChunkName: "plain-c" */ "./c")).default).toBe(
		"c"
	);
	expect((await import(/* webpackChunkName: "plain-d" */ "./d")).default).toBe(
		"d"
	);
	expect((await import(/* webpackChunkName: "plain-e" */ "./e")).default).toBe(
		"e"
	);
	expect(
		(await import(/* webpackChunkName: "static-one" */ "./a")).default
	).toBe("a");
	expect(
		(await import(/* webpackChunkName: "static-two" */ "./b")).default
	).toBe("b");
});
