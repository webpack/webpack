const one = <T,>(x: T) => x;
const constant = <const T,>(x: T) => x;
const defaulted = <T = string,>(x: T) => x;
const extended = <T extends U>(x: T) => <a<T> b={x as U} />;
const two = <T, U>(x: T, y: U) => x;
const later = async <T,>(x: T) => x;
function plain<T>(x: T) { return <a>{x!}{x satisfies U}</a>; }
const wrapped = [(<a />)!, (<a />)<b>, <a /> as b, (<a />)! < c, a < <b />];
const long = <Component<First, Second> attribute="a value that is long" another={value as string} />;
const pattern = a < /b/;
