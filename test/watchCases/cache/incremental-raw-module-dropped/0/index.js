import { a } from "./lib";
import fs from "fs";
import other from "./other";

it("should import the ignored module from two modules", () => {
	expect(a).toBe("a");
	expect(fs).toEqual({});
	expect(other).toBe(fs);
});
