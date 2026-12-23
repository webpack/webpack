Object.defineProperty(Object.prototype, "m", {
 configurable: true,
 get() { throw new Error("inherited method was read"); }
});
Object.defineProperty(Object.prototype, "length", {
 configurable: true,
 get() { throw new Error("inherited length was read"); }
});
