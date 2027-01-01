import /*! import */ { join } /*! from */ from "path";
function first() /*! body */ {
	return { method() /*! method */ { return this; } };
}
const second = (a) /*! arrow */ => {
	for (/*! head */;;) /*! loop */ { return a; }
};
class Third { value /*! field */ = 1; }
try { second(); } catch /*! catch */ (error) { join(error); }
if /*! if */ (/* @license inner */ first) {
	switch /*! switch */ (second) { case 1 /*! case */: join(); break; case 2: first(); }
}
console.log(first());
console.log /*! merged */ (/*! two */ /*! together */ ((second(2))) /*! after */, new Third() /*! last */);
// @license of a line
console /* plain */ .log(/*! nested */ function () /*! inner */ { return /*! value */ first() /*! end */; });
export /*! export */ { first /*! name */ as /*! as */ renamed };
