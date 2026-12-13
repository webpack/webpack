const error = new Error("hidden");
Object.defineProperty(error, "code", { value: "E_HIDDEN" });

module.exports = error;
