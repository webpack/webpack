import css from "./style.css";
import trigger from "./trigger";

it("should keep the rendered embedded source when rebuilding", () => {
	expect(trigger).toBe(Number(WATCH_STEP));
	expect(css).toContain("/*!rendered*/");
});
