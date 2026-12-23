// A string its block, loop, `if` or `try` opens is no directive once they go.
function fromLoop() { do { "use strict"; console.log("loop"); } while (0); return this === undefined; }
function fromLoopAlone() { do { "use strict"; } while (0); return this === undefined; }
function fromNestedLoop() { do { do { "use strict"; console.log("nested"); } while (0); } while (0); return this === undefined; }
function fromIf() { if (1) { "use strict"; console.log("if"); } return this === undefined; }
function fromElse() { if (0) {} else { "use strict"; console.log("else"); } return this === undefined; }
function fromTry() { try { "use strict"; console.log("try"); } finally {} return this === undefined; }
function fromSwitch() { switch (1) { case 1: "use strict"; console.log("switch"); } return this === undefined; }
function fromComment() { do { /*! kept */ "use strict"; console.log("comment"); } while (0); return this === undefined; }
function afterDirective() { "use other"; do { "use strict"; console.log("directive"); } while (0); return this === undefined; }
function afterVar() { var unused; do { "use strict"; console.log("var"); } while (0); return this === undefined; }
function keepsDirective() { "use strict"; do { "other"; console.log("strict"); } while (0); return this === undefined; }
var method = { read() { do { "use strict"; console.log("method"); } while (0); return function () { return this === undefined; }(); } };
var arrow = () => { do { "use strict"; console.log("arrow"); } while (0); return function () { return this === undefined; }(); };
