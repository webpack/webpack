function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
console.log("positive", scoped(0));
function probe(value){try{value.missing(scoped(0))}catch(error){console.log("authored",error.name,error.message)}}probe({});
