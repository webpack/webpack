const date = /(?<year>\d{4})-(?<month>\d\d)/u; const { year, month } = date.exec("on 2026-12").groups;
console.log(year, month, "2026-12".replace(date, "$<month>/$<year>"), /a.b/s.test("a\nb"), /^.$/u.test("\u{1F600}"), "\u{1F600}".length, /a/y.test("ba"), /(?<x>.)\k<x>/.test("aa"));
