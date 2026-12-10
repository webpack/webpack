import rcdataSource from "./rcdata.html";
import rawtextSource from "./rawtext.html";
import scriptdataSource from "./scriptdata.html";
import plaintextSource from "./plaintext.html";
import quoteAttributes from "../_helpers/quoteAttributes";
const rcdata = quoteAttributes(rcdataSource);
const rawtext = quoteAttributes(rawtextSource);
const scriptdata = quoteAttributes(scriptdataSource);
const plaintext = quoteAttributes(plaintextSource);

it("should parse fragments using RCDATA, RAWTEXT, script-data and plaintext modes", () => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(rcdataSource).toMatchSnapshot();
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(rawtextSource).toMatchSnapshot();
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(scriptdataSource).toMatchSnapshot();
	}
	if (!process.env.WEBPACK_TEST_MINIMIZE) {
		expect(plaintextSource).toMatchSnapshot();
	}
});
