import { next as nextA } from "./a";
import { next as nextB, shorthand } from "./b";
import c from "./c";

const name = "index";

it("renames colliding names of modules whose scopes were parsed on a thread", () => {
	expect(nextA()).toBe("a1");
	expect(nextB()).toBe("b11");
	expect(nextA()).toBe("a2");
	expect(shorthand).toEqual({ name: "b", counter: 10 });
	expect(name).toBe("index");
	expect(c().next().value).toBe("c");
});
