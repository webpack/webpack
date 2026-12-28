function scoped(n) {
    for (; n < 3; n++) {
        if (typeof inner === "function") break;
        function inner() {}
    }
    return n;
}
console.log("positive", scoped(0));
function outer(value){function inner(){return value.x}return inner()}console.log(outer({x:1}));
