const log = [];
const next = (x) => { log.push(x); return x; };
function defaults(a = next(1), { b = next(2), ...others } = {}, [c = a, ...tail] = [], ...rest) { return [a, b, others, c, tail, rest]; }
console.log(JSON.stringify([defaults(), defaults(undefined, { b: null, d: 4 }, [undefined, 5, 6], 7, 8), defaults(null, { b: 0 }, [9])]));
const early = (a, b = a ? "set" : "unset") => { if (b === "unset") return a; return b; };
console.log(early(0), early(1), early(0, "x"), log.join());
function shadow(x, y = () => x) { var x = 2; return [x, y()]; } console.log(shadow(1).join());
