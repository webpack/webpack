import { id } from "./a";
import { id as idB } from "./b";

it("should name a new module and keep the other names", () => {
	expect(id).toBe("./a.js");
	expect(idB).toBe("./b.js");
});
