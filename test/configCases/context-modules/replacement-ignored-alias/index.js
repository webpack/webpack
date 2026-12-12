/**
 * @param {string} id module name inside the context
 * @returns {Promise<{ default: string }>} the loaded module
 */
const load = (id) => import(`ignored/${id}`);

it("should leave a context aliased to false unchanged", async () => {
	await expect(load("a")).rejects.toMatchObject({ code: "MODULE_NOT_FOUND" });
});
