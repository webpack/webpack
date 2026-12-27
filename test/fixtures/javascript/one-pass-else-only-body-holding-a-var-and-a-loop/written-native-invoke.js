console.log("published", typeof globalThis.product);
for (const value of [2, 1n, Symbol("native"), { valueOf: function () { console.log("valueOf"); return 1n; } }]) {
 try { console.log(globalThis.product(value)); }
 catch (error) { console.log(error.name, error.message); }
}
