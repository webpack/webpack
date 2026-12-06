let count = 0;
export const increment = () => ++count;
export { count };
export const name = () => "shared";
// the entry declares a `value` of its own at the same top level
export const value = () => "shared value";
