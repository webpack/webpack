const a = (): (void) => {};
const b = (): (void | string) => {};
const c = (_: number): ({ a: true }) => ({ a: true });
const d = (_: number): ([a: true]) => [true];
const e = (): (string)[] => [];
const f = (): ((x: number) => void) => () => {};
const g = (): (typeof a) => a;
const h = (): ([a: string, b: number]) => ["a", 1];
const i = (): ({ a: string, b?: number }) => ({ a: "" });
function j(): (void) {}
async (): (Promise<void>) => {};
