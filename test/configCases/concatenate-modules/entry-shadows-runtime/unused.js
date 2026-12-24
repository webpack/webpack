import { Map, Promise } from "./names";

it("should leave names alone that the runtime does not read", () => {
	expect(Map.name).toBe("Map");
	expect(Promise.name).toBe("Promise");
});
