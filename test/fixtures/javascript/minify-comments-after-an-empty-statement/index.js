{;/*! a block opening with an empty statement */}
say(1);
{;;/*! two of them */}
say(2);
{/*! before it */;/*! and after it */}
say(3);
{ say(4);;/*! after a call */}
say(5);
{{;/*! nested */}}
say(6);
function body() {;/*! a function's body */}
body();
if (say) {;/*! an if */}
for (let i = 0; i < 1; i++) {;/*! a loop */}
try {;/*! a try */} finally { say(7); }
{;/*! dropped with its block, before */}/*! another */
say(8);
{;/* not legal */}
say(9);
{;/*! at the end */}/*! after it */
