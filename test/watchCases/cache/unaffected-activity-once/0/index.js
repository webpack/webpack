import "./importer";
import "./effect";

it("should render an import as active once no plugin deactivates it", () => {
	expect(STATE.effect).toBe(WATCH_STEP);
});
