import * as cjsNs from "./lib.cjs";
import * as dynamicNs from "./dynamic.cjs";
import * as nestedNs from "./nested.cjs";
import * as jsonNs from "./data.json";
import * as esmNs from "./esm.js";

const { default: cjs } = cjsNs;
const { default: dynamic } = dynamicNs;
const {
	default: { greet: nestedGreet }
} = nestedNs;
const { default: json } = jsonNs;
const { default: esmGreet, unused: esmUnused } = esmNs;

it("should keep CommonJS, JSON and ESM exports when namespace default is destructured", () => {
	expect(cjs.greet("Ann")).toBe("hi Ann");
	expect(dynamic.greet("Ann")).toBe("hi Ann");
	expect(nestedGreet("Ann")).toBe("hi Ann");
	expect(json.greet).toBe("hi Ann");
	expect(esmGreet("Ann")).toBe("hi Ann");
	expect(esmUnused).toBe("unused");
});

it("should keep direct namespace default access working", () => {
	expect(cjsNs.default.greet("Ann")).toBe("hi Ann");
	expect(jsonNs.default.greet).toBe("hi Ann");
});
