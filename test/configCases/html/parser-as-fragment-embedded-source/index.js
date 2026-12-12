import tbody from "./tbody.html";

it("should hand a fragment's context element to renderEmbeddedSource", () => {
	expect(tbody).toContain("<!--as:tbody-->");
	expect(tbody).toContain("<td>cell</td>");
});
