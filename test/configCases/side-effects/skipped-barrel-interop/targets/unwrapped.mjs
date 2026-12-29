const value = { default: "unwrapped default", a: "unwrapped a" };

export { value as "module.exports" };
export default "esm default";
export const a = "esm a";
