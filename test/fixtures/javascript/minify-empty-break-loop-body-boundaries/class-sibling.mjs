function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
console.log("positive", scoped(0));
function probe(handler){try{handler(class{method(value){return value}})}catch(error){console.log("caught-class",error.message)}}
probe(null);
