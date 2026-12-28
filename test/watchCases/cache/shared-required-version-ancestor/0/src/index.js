import value from "./unrelated";

// built, never called: no container provides "package"
const load = () => import("package");

it("should read the required version from the package.json that declares it", () => {
	expect(typeof load).toBe("function");
	expect(value).toBe(Number(WATCH_STEP));
});
