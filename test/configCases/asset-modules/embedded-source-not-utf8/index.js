import latin1 from "data:text/css;base64,YXtjb250ZW50OiLpIn0=";
import utf8 from "data:text/css;base64,YXtjb250ZW50OiLDqSJ9";

it("should keep bytes that are not UTF-8 when a hook is offered the payload", () => {
	expect(latin1).toBe("data:text/css;base64,YXtjb250ZW50OiLpIn0=");
	const prefix = "data:text/css;base64,";
	expect(utf8.startsWith(prefix)).toBe(true);
	// the CSS minimizer may declare the charset of the UTF-8 payload
	expect(
		Buffer.from(utf8.slice(prefix.length), "base64")
			.toString("utf8")
			.replace(/^@charset "UTF-8";/, "")
	).toBe('a{content:"\u00e9"}');
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(utf8).toBe("data:text/css;base64,YXtjb250ZW50OiLDqSJ9");
	}
});
