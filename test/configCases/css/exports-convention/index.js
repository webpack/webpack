import * as styles1 from "./style.module.css?camel-case#1";
import * as styles2 from "./style.module.css?camel-case#2";

const prod = process.env.NODE_ENV === "production";
const target = process.env.TARGET;

it("concatenation and mangling should work", () => {
	expect(styles1.class).toBe(prod ? "Q0FGvN" : "style_module_css_camel-case_1-class");
	expect(styles1["default"]).toBe(prod ? "wHijJZ" : "style_module_css_camel-case_1-default");
	expect(styles1.fooBar).toBe(prod ? "_1GB0u9" : "style_module_css_camel-case_1-foo_bar");
	expect(styles1.foo_bar).toBe(prod ? "_1GB0u9" :"style_module_css_camel-case_1-foo_bar");

	if (prod) {
		expect(styles2).toMatchObject({
			"btn--info_is-disabled_1": "DehCYa",
			"btn-info_is-disabled": "js36Eu",
			"btnInfoIsDisabled": "js36Eu",
			"btnInfoIsDisabled1": "DehCYa",
			"class": "Q0FGvN",
			"default": "wHijJZ",
			"foo": "bar",
			"fooBar": "_1GB0u9",
			"foo_bar": "_1GB0u9",
			"my-btn-info_is-disabled": "value",
			"myBtnInfoIsDisabled": "value",
			"simple": "_1V_WQw",
		});

		expect(Object.keys(__webpack_modules__).length).toBe(target === "web" ? 8 : 1)
	}
});

it("should have correct convention for css exports name", (done) => {
	Promise.all([
		import("./style.module.css?as-is"),
		import("./style.module.css?camel-case"),
		import("./style.module.css?camel-case-only"),
		import("./style.module.css?dashes"),
		import("./style.module.css?dashes-only"),
		import("./style.module.css?upper"),
		import("./style.module.css?upper-no-named-exports"),
	]).then(([asIs, camelCase, camelCaseOnly, dashes, dashesOnly, upper, upperNoNamedExport]) => {
		expect(asIs).toMatchSnapshot('as-is');
		expect(camelCase).toMatchSnapshot('camel-case');
		expect(camelCaseOnly).toMatchSnapshot('camel-case-only');
		expect(dashes).toMatchSnapshot('dashes');
		expect(dashesOnly).toMatchSnapshot('dashes-only');
		expect(upper).toMatchSnapshot('upper');
		expect(upperNoNamedExport.default).toMatchSnapshot('upper-and-no-named-export');
		done()
	}).catch(done)
});
