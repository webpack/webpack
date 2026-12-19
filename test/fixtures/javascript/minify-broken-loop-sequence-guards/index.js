globalThis.c = function () { console.log("c"); return true; };
globalThis.d = function () { console.log("d"); return true; };
for (c(); d();) break;
if (c()) for (d(); c();) break;
done: for (d(); c();) break done;
for (c(); function () { console.log("test"); return true; }();) break;
