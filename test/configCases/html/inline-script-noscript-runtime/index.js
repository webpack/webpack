import head from "./head.html";
import leader from "./leader.html";
import early from "./early.html";

it("should leave a script inside noscript as written", () => {
	expect(head).toContain("<noscript><script>window.MARK_B = 2;</script></noscript>");
	expect(leader).toContain(
		"<noscript><script>window.MARK_N = 1;</script></noscript>"
	);
	expect(early).toContain("<noscript>");
	expect(early).not.toContain("window.MARK_E");
});
