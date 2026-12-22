console.log(globalThis.commentProduct(3));
console.log(globalThis.commentProduct({ valueOf() { console.log("valueOf"); return 4; } }));
