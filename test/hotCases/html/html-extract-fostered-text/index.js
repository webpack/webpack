import "./page.html";

it("should patch a body whose text the parser moves out of a table once", (done) => {
	document.body.innerHTML = "<table>version 1<tr><td>cell</td></tr></table>";

	NEXT(
		require("../../update")(done, true, () => {
			const body = document.body.innerHTML.trim();
			expect(body.split("version 2")).toHaveLength(2);
			expect(body.split("cell")).toHaveLength(2);
			expect(body).not.toContain("version 1");
			// a minimized build moves the text out of the table and drops end tags
			if (!process.env.WEBPACK_TEST_MINIMIZE) {
				const fresh = document.createElement("div");
				fresh.innerHTML = "<table>version 2<tr><td>cell</td></tr></table>";
				expect(body).toBe(fresh.innerHTML);
			}
			done();
		})
	);
});
