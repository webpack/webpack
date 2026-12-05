import html from "./page.html";

const headOf = (text) => /<head[^>]*>([\s\S]*?)<\/head>/i.exec(text)[1];

it("should patch the head of a page that marks only some scripts", (done) => {
	// The served page drops the mark of an ASCII chunk the string keeps.
	expect(headOf(html)).toContain(' charset="utf-8"');
	document.head.innerHTML = headOf(html).replace(' charset="utf-8"', "");

	NEXT(
		require("../../update")(done, true, () => {
			expect(window.location.__reloadCount__ || 0).toBe(0);
			const meta = document.head.children.filter(
				(element) => element.getAttribute("name") === "description"
			);
			expect(meta).toHaveLength(1);
			expect(meta[0].getAttribute("content")).toBe("v2");
			// a script's body is compared as written, only its start tag loosely
			const notes = document.head.children.filter(
				(element) => element.getAttribute("id") === "note"
			);
			expect(notes).toHaveLength(1);
			expect(notes[0].textContent).toBe("");
			done();
		})
	);
});
