import script from "data:text/javascript;charset=iso-8859-1,export default %22caf%E9%22;";
import stylesheet from "data:text/css;charset=iso-8859-1,a::after{content:%22caf%E9%22}";
import source from "data:text/plain;charset=iso-8859-1,caf%E9";
import utf8 from "data:text/javascript;charset=utf-8,export default %22caf%C3%A9%22;";

it("should decode a classic script in the charset its data URL declares", () => {
	expect(script).toBe("café");
	expect(utf8).toBe("café");
});

it("should decode a stylesheet in the charset its data URL declares", () => {
	expect(stylesheet).toContain('"café"');
});

it("should decode a source asset in the charset its data URL declares", () => {
	expect(source).toBe("café");
});
