import broken from "./broken";
import trigger from "./trigger";

it("should report a module hash error on every rebuild", () => {
	expect(broken).toBe("broken");
	expect(trigger).toBe(Number(WATCH_STEP));
});
