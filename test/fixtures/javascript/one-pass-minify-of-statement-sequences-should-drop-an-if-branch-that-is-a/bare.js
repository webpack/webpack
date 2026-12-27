console.log("before");
for (;;) { break; continue; }
console.log("after");
own: for (;;) { break own; continue own; }
console.log("end");
