function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
console.log("positive", scoped(0));
function probe(){try{throw new Error("kept-message")}catch(error){console.log("custom",error.message)}}probe();
