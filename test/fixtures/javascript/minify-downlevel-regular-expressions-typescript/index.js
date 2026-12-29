// _shared/downlevel/regular-expressions.js compiled by TypeScript 5.9.3, target es5.
var date = /(?<year>\d{4})-(?<month>\d\d)/u;
var _a = date.exec("on 2026-12").groups, year = _a.year, month = _a.month;
console.log(year, month, "2026-12".replace(date, "$<month>/$<year>"), /a.b/s.test("a\nb"), /^.$/u.test("\uD83D\uDE00"), "\uD83D\uDE00".length, /a/y.test("ba"), /(?<x>.)\k<x>/.test("aa"));
