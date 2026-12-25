export { exportedEarly as early };
export const { exported } = await import("./barrel.js");
const { exportedEarly } = await import("./barrel.js");
export const reads = [exported.used, exportedEarly.used];
