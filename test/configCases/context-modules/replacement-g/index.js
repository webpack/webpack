/**
 * @param {string} id module name inside the context
 * @returns {Promise<{ default: string }>} the loaded module
 */
const load = (id) => import(`./folder/${id}`);

it("should resolve a relative resource from the matched directory", async () => {
	expect((await load("a")).default).toBe("sub/a");
});
