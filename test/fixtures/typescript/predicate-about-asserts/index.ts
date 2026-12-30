type A = (asserts: string) => asserts is string;
declare function a(asserts: string): asserts is string;
function b(asserts): asserts is string {}
const c = (asserts): asserts is string => d;
class D {
	e(asserts): asserts is string {}
}
