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
	expect(rcdataSource).toMatchSnapshot();
	expect(rawtextSource).toMatchSnapshot();
	expect(scriptdataSource).toMatchSnapshot();
	expect(plaintextSource).toMatchSnapshot();
});
