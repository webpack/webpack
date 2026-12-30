enum Direction { Up, Down = 2, "left-hand", Right = Up | Down, }
const enum Flags { None = 0, All = ~None }
declare enum Ambient { A }
declare const enum AmbientConst { A = 1 }
export enum Exported {}
namespace Outer.Inner {
	export const value = 1;
	const hidden: number = 2;
	import alias = Outer.Other;
	export import shown = Outer.Other;
	export { hidden };
	namespace Nested {}
	export function f(): void {}
}
declare namespace Types {
	const a: string, b: number;
	let c;
	function f(...rest: string[]): void;
	class C { m(): void }
	export default a;
}
declare module "pkg" {
	import other from "other";
	export * from "other";
	export = other;
	global { var shared: string }
}
declare module "bare";
declare global {
	interface Window { extra: string }
}
module Legacy {}
/re/.test("a");
