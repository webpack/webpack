import webpack from "webpack";
import type { Program } from "estree";

const syntax = webpack.javascript.syntax;
const source = "enum E { A }";

// A program shaped like another parser's TypeScript ESTree, not JS ESTree.
interface ExternalProgram {
	type: "Program";
	sourceType: "module";
	range: [number, number];
	body: {
		type: "TSEnumDeclaration";
		id: { type: "Identifier"; name: string };
		body: { type: "TSEnumBody"; members: { type: "TSEnumMember" }[] };
	}[];
}
declare const external: ExternalProgram;
const written = syntax.parser.fromEstreeObject(external, source, {
	typescript: true
});
const parsed = syntax.parser.parseProgram(source, 0, { typescript: true });
for (const handle of [written, parsed]) {
	const tree = syntax.toEstreeObject(handle);
	if (tree && tree.body[0].type === "TSEnumDeclaration") {
		const name: string = tree.body[0].id.name;
		const members = tree.body[0].body.members;
		void [name, members];
	}
}
// @ts-expect-error a TypeScript program needs full-tree mode
syntax.parser.fromEstreeObject(external, source);

declare const js: Program;
const jsHandle = syntax.parser.fromEstreeObject(js, "var x = 1");
const jsTree = syntax.toEstreeObject(jsHandle);
if (jsTree?.type === "Program") {
	const program: Program = jsTree;
	void program;
}
const strip = syntax.toEstreeObject(
	syntax.parser.parseProgram("const x: number = 1", 0, { typescript: "strip" })
);
if (strip?.type === "Program") {
	const program: Program = strip;
	void program;
}
