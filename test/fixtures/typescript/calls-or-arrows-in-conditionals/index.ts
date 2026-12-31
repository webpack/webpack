const call = a ? async <T>(b) : c => d;
const arrow = a ? async <T>(b) : c => d : e;
const plain = a ? <T>(b): c => d : e;
const nested = a ? b ? async <T>(c) : d => e : f : g;
const block = a ? <T>(b: T): c => { return `${b}`; } : d;
