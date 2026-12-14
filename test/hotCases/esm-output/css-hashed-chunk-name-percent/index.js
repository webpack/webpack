import update from "../../update.esm";

const stylesheets = () =>
	[...document.getElementsByTagName("link")].filter(
		(link) => link.rel === "stylesheet"
	);

it("should reload a lazily loaded stylesheet whose filename has a percent sign", (done) => {
	import("./lazy.css")
		.then(() => {
			const [link] = stylesheets();
			expect(link.href).toMatch(/\/lazy_css%2550\.[0-9a-f]+\.css/);
			expect(link.sheet.css).toContain("red");
			NEXT(
				update(done, true, () => {
					const active = stylesheets().filter((l) => !l.sheet.disabled);
					expect(active).toHaveLength(1);
					expect(active[0].href).toMatch(/\/lazy_css%2550\.[0-9a-f]+\.css/);
					expect(active[0].href.split("?")[0]).not.toBe(link.href);
					expect(active[0].sheet.css).toContain("blue");
					done();
				})
			);
		})
		.catch(done);
});

import.meta.webpackHot.accept();
