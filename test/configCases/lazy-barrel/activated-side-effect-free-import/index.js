import { f2 } from "./user0.js";
import { h0 } from "./user1.js";
import { f3 } from "./user2.js";
import { f6 } from "./user3.js";

it("should not report a side-effect-free import activated after deferral as missing", () => {
	expect([f2(), h0(), f3(), f6()]).toEqual(["f2", "h0", "f3:h0", "f6"]);
});
