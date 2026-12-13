const error = new Error("caused");
// older Node.js versions drop the cause in a clone
Object.defineProperty(error, "cause", { value: "cause" });

module.exports = error;
