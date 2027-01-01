function first() /* body */ {
	return { method() /* method */ { return this; } };
}
const second = (a) /* arrow */ => {
	for (/* head */;;) /* loop */ { return a; }
};
if /* if */ (first) {
	switch /* switch */ (second) { case 1 /* case */: console.log(1); break; case 2: console.log(2); }
}
console.log((/* group */ first)() /* last */, second(/* argument */ 2)); // line
console.log(/* before */ /* @__PURE__ */ first /* after */ ());
console.log(function () /* outer */ { return () /* inner */ => first() /* end */; });
