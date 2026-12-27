import * as plain from "./plain";
import star, { missing as starMissing } from "./star";
import { missing as nestedMissing } from "./nested";
import { twice } from "./ambiguous";
import { missing as cjsMissing } from "./cjs";
import { missing as dynamicMissing } from "./dynamic";
import { common, esm } from "./provided";

it("should build a module checked for an export it doesn't have", () => {
	expect("missing" in plain).toBe(false);
	expect(plain.missing).toBe(undefined);
});

it("should build a module no star re-export provides the name of", () => {
	expect(star).toBe(undefined);
	expect(starMissing).toBe(undefined);
	expect(nestedMissing).toBe(undefined);
	expect(cjsMissing).toBe(undefined);
	expect(dynamicMissing).toBe(undefined);
});

it("should build a module two star re-exports provide the name of", () => {
	expect(twice).toBe(undefined);
});

it("should use a name a star re-export provides", () => {
	expect(esm).toBe("esm");
	expect(common).toBe("common");
});
