import html from "./page.html";

const headOf = (text) => /<head[^>]*>([\s\S]*?)<\/head>/i.exec(text)[1];

it("should patch the head of a page whose module scripts need no mark", (done) => {
	// a module script is read as UTF-8, so module output marks none
	expect(headOf(html)).not.toMatch(/<script\b[^>]* charset=/);
	document.head.innerHTML = headOf(html);

	NEXT(
		require("../../update")(done, true, () => {
			expect(window.location.__reloadCount__ || 0).toBe(0);
			const meta = document.head.children.filter(
				(element) => element.getAttribute("name") === "description"
			);
			expect(meta).toHaveLength(1);
			expect(meta[0].getAttribute("content")).toBe("v2");
			// the data block's new body is patched in
			const notes = document.head.children.filter(
				(element) => element.getAttribute("id") === "note"
			);
			expect(notes).toHaveLength(1);
			expect(notes[0].textContent).toBe("");
			done();
		})
	);
});
