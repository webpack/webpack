export const a = import(true && (x ? "./a" : "./b"));
export const b = import(false || (x ? "./a" : "./b"));
