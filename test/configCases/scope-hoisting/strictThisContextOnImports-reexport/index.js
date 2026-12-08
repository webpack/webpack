import * as leaf from "./leaf";
import { sub, onlyReexportSub, extSub, obj } from "./reexport";
import { nested } from "./reexport2";

it("should preserve this context on direct and re-exported namespaces", () => {
	expect(leaf.who()).toBe(leaf);
	expect(leaf.who().val).toBe(42);

	expect(sub.who()).toBe(sub);
	expect(sub.who().val).toBe(42);

	expect(onlyReexportSub.who()).toBe(onlyReexportSub);
	expect(onlyReexportSub.who().val).toBe(123);

	expect(nested.sub.who()).toBe(nested.sub);
	expect(nested.sub.who().val).toBe(42);

	expect(nested.onlyReexportSub.who()).toBe(nested.onlyReexportSub);
	expect(nested.onlyReexportSub.who().val).toBe(123);

	expect(extSub.who()).toBe(extSub);
	expect(extSub.who().val).toBe(99);

	expect(obj.who()).toBe(obj);
	expect(obj.who().val).toBe(7);

	expect(sub.obj.who()).toBe(obj);
	expect(sub.obj.who().val).toBe(7);
});
