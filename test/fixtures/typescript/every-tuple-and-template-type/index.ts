type A = [];
type A = [a];
type A = [a,];
type A = [a, b];
type A = [a?];
type A = [a, b?];
type A = [...a];
type A = [a, ...b[]];
type A = [...a, b];
type A = [a: b];
type A = [a?: b];
type A = [...a: b[]];
type A = [a: b, c?: d, ...e: f[]];
type A = [a: b, c];
type A = [a[], b["c"]?];
type A = [(a) => b, new () => c];
type A = [a | b, c & d];
type A = [[a], [b, [c]]];
type A = [a extends b ? c : d];
type A = [a.b.c, d<e>];
type A = [string: a, number: b, null: c, this: d];
type A = [...readonly a[]];
type A = [...[a, b], ...c];
type A = readonly [a: b];
type A = [
	// first
	a,
	/* second */ b
];
type A = [a]["length"];
type A = [a?][];
type A = [typeof a?];
type A = ``;
type A = `a`;
type A = `${a}`;
type A = `a${b}c${d}e`;
type A = `${a | b}`;
type A = `${infer1}`;
type A = `a\n\u0041\`${b}`;
type A = `${`${a}`}`;
type A = `${a extends `${infer B}` ? B : c}`;
type A = `${{ a: b }["a"]}`;
type A = `
line
${a}
line`;
type A = `a`[];
type A = `${string}-${number}`["length"];
type A = `${A<B>}`;
type A = `${A<B<C>>}`;
