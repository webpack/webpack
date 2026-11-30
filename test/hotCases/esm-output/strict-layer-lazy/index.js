import { load as loadStrict } from "./strict.mjs";
import { load as loadLoose } from "./loose.js";

it("should keep the proxy of a module in a `strict` layer apart from a strict importer's proxy", (done) => {
	const strict = loadStrict();
	const loose = loadLoose();
	NEXT_DEFERRED(
		require("../../update")(done, true, () => {
			Promise.all([strict, loose]).then(([strictNamespace, looseNamespace]) => {
				expect(strictNamespace.default).toBe(null);
				expect(looseNamespace.default).toBe("strict");
				done();
			}).catch(done);
		})
	);
});
