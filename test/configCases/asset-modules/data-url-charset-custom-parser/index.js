import script from "data:text/javascript;charset=iso-8859-1,export default %22caf%E9%22;";

it("should decode a data URL in its charset for a parser that does not say it reads text", () => {
	expect(script).toBe("café");
});
