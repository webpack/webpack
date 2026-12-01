const fs = require("fs");
const path = require("path");

for (const name of ["classic.html", "module.html"]) {
	it(`should leave a remote script or preload pinned by integrity as written (${name})`, () => {
		const html = fs.readFileSync(path.resolve(__dirname, name), "utf-8");
		expect(html).toContain(
			'<link rel="modulepreload" href="https://cdn.example.com/preloaded.js" integrity="sha384-preloadPin" crossorigin>'
		);
		expect(html).toContain(
			'<script src="https://cdn.example.com/classic.js" integrity="sha384-classicPin" crossorigin="anonymous"></script>'
		);
		expect(html).toContain(
			'<script type="module" src="https://cdn.example.com/module.js" integrity="sha384-modulePin" crossorigin></script>'
		);
		// The local script is still bundled, with the integrity of its chunk.
		const local = html.match(/<script\b[^>]*\bsrc="local\.[^"]+\.js"[^>]*>/);
		expect(local[0]).toMatch(/integrity="sha384-/);
		expect(html.match(/integrity=/g)).toHaveLength(4);
	});
}
