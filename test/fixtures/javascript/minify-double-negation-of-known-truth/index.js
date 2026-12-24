var held = "text",
	other = "2";
var either = (first, second) => !!(first ? !0 : second);
var neither = (first, second) => !!(first ? !1 : second);
var compared = (first, second) => !!(first ? !0 : second < 3);
var ended = (first, second) => !!(first < 3 || (second, !0));
console.log(
	either(held, 0),
	either(0, held),
	neither(0, held),
	compared(held, 1),
	ended(held, 1)
);
console.log(
	!!(void 0 || !0),
	!!(held < 3 || !0),
	!!(other < 3 && !1),
	!!(held ? !0 : other < 3),
	!!(void 0 || (held ? !0 : !1)),
	!!(void 0 || delete 1),

	!!(void 0 || !0) === held
);
if (!!(held ? !0 : other < 3) === !0) console.log("same");
