/**
 * @param {string} id module name inside the context
 * @returns {Promise<{ default: string }>} the loaded module
 */
const load = (id) => import(`ignored/${id}`);

it("should leave a context aliased to false unchanged", async () => {
	let error;
	try {
		await load("a");
	} catch (err) {
		error = err;
	}
	expect(error.code).toBe("MODULE_NOT_FOUND");
});
