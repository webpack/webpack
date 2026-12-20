// the id the config's plugin gives the unnamed chunk `./c`
const UNNAMED_ID = "unnamed";

it("should not read an inherited key as the file name of an unnamed chunk", async () => {
	expect(__webpack_get_script_filename__(UNNAMED_ID)).toBe(`${UNNAMED_ID}.js`);
	Object.prototype[UNNAMED_ID] = "first";
	try {
		expect(__webpack_get_script_filename__(UNNAMED_ID)).toBe(
			`${UNNAMED_ID}.js`
		);
	} finally {
		delete Object.prototype[UNNAMED_ID];
	}
	const { default: value } = await import("./c");
	expect(value).toBe("c");
});

it("should load the named chunks", async () => {
	expect((await import(/* webpackChunkName: "first" */ "./a")).default).toBe(
		"a"
	);
	expect((await import(/* webpackChunkName: "second" */ "./b")).default).toBe(
		"b"
	);
});
