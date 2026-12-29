const a = <string>value;
const b = <Array<string>>value.items;
const c = <const>["a"];
const d = <T>(value);
const e = <T,>(value) => value;
const f = <const T extends U = V>(value: T): T => value;
(<any>target).key = 1;
(target as any).key = 1;
[a!, (b as any), <any>c] = list;
({ a: a!, b: (b satisfies any) } = object);
a! += 1;
for (a! of list) {}
a!! = value;
(a as T as U) = value;
[a!!, (<T>b)!] = list;
({ a: b! as T } = object);
