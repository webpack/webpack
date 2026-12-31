const trailing = <T,>(a: T) => <b>{a}</b>;
const several = <T, U>(a: T, b: U): U => b;
const constrained = <T extends U>(a: T) => a;
const assigned = <T = any,>(a: T) => a;
const constant = <const T,>(a: T) => a;
const asynchronous = async <T,>(a: T): Promise<T> => <b />;
