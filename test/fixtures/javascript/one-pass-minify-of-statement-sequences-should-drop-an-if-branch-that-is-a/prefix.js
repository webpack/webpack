function start() { console.log("b"); return 1; }
function side() { console.log("c"); }
function region(flag) { if (start()) 1; else 2; if (flag) 1; else side(); for (;;) if (flag) 1; else break; }
region(0);
console.log("done");
