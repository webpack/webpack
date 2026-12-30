## tokenizes: tokens

```
comment[0,85|2,85|0,2]// var[86,89] name[90,94] =[95,96] regexp[97,129|98,127|128,129]=/(?<year>\d{4})-(?<month>\d\d)/u ;[129,130] var[131,134] name[135,137] =[138,139] name[140,144] .[144,145] name[145,149] ([149,150] string[150,162|151,161]="on 2026-12" )[162,163] .[163,164] name[164,170] ,[170,171] name[172,176] =[177,178] name[179,181] .[181,182] name[182,186] ,[186,187] name[188,193] =[194,195] name[196,198] .[198,199] name[199,204] ;[204,205] name[206,213] .[213,214] name[214,217] ([217,218] name[218,222] ,[222,223] name[224,229] ,[229,230] string[231,240|232,239]="2026-12" .[240,241] name[241,248] ([248,249] name[249,253] ,[253,254] string[255,273|256,272]="$<month>/$<year>" )[273,274] ,[274,275] regexp[276,282|277,280|281,282]=/a.b/s .[282,283] name[283,287] ([287,288] string[288,294|289,293]="a\nb" )[294,295] ,[295,296] regexp[297,303|298,301|302,303]=/^.$/u .[303,304] name[304,308] ([308,309] string[309,323|310,322]="😀" )[323,324] ,[324,325] string[326,340|327,339]="😀" .[340,341] name[341,347] ,[347,348] regexp[349,353|350,351|352,353]=/a/y .[353,354] name[354,358] ([358,359] string[359,363|360,362]="ba" )[363,364] ,[364,365] regexp[366,380|367,379]=/(?<x>.)\k<x>/ .[380,381] name[381,385] ([385,386] string[386,390|387,389]="aa" )[390,391] )[391,392] ;[392,393] end=394
```

## parses: tree

```
Program[0,394] sourceType="module"
  body[0]: VariableDeclaration[86,130] kind="var"
    declarations: VariableDeclarator[90,129]
      id: Identifier[90,94] name="date"
      init: Literal[97,129] raw="/(?<year>\\d{4})-(?<month>\\d\\d)/u"
  body[1]: VariableDeclaration[131,205] kind="var"
    declarations[0]: VariableDeclarator[135,170]
      id: Identifier[135,137] name="_a"
      init: MemberExpression[140,170]
        object: CallExpression[140,163]
          callee: MemberExpression[140,149]
            object: Identifier[140,144] name="date"
            property: Identifier[145,149] name="exec"
          arguments: Literal[150,162] value="on 2026-12" raw="\"on 2026-12\""
        property: Identifier[164,170] name="groups"
    declarations[1]: VariableDeclarator[172,186]
      id: Identifier[172,176] name="year"
      init: MemberExpression[179,186]
        object: Identifier[179,181] name="_a"
        property: Identifier[182,186] name="year"
    declarations[2]: VariableDeclarator[188,204]
      id: Identifier[188,193] name="month"
      init: MemberExpression[196,204]
        object: Identifier[196,198] name="_a"
        property: Identifier[199,204] name="month"
  body[2]: ExpressionStatement[206,393]
    expression: CallExpression[206,392]
      callee: MemberExpression[206,217]
        object: Identifier[206,213] name="console"
        property: Identifier[214,217] name="log"
      arguments[0]: Identifier[218,222] name="year"
      arguments[1]: Identifier[224,229] name="month"
      arguments[2]: CallExpression[231,274]
        callee: MemberExpression[231,248]
          object: Literal[231,240] value="2026-12" raw="\"2026-12\""
          property: Identifier[241,248] name="replace"
        arguments[0]: Identifier[249,253] name="date"
        arguments[1]: Literal[255,273] value="$<month>/$<year>" raw="\"$<month>/$<year>\""
      arguments[3]: CallExpression[276,295]
        callee: MemberExpression[276,287]
          object: Literal[276,282] raw="/a.b/s"
          property: Identifier[283,287] name="test"
        arguments: Literal[288,294] value="a\nb" raw="\"a\\nb\""
      arguments[4]: CallExpression[297,324]
        callee: MemberExpression[297,308]
          object: Literal[297,303] raw="/^.$/u"
          property: Identifier[304,308] name="test"
        arguments: Literal[309,323] value="😀" raw="\"\\uD83D\\uDE00\""
      arguments[5]: MemberExpression[326,347]
        object: Literal[326,340] value="😀" raw="\"\\uD83D\\uDE00\""
        property: Identifier[341,347] name="length"
      arguments[6]: CallExpression[349,364]
        callee: MemberExpression[349,358]
          object: Literal[349,353] raw="/a/y"
          property: Identifier[354,358] name="test"
        arguments: Literal[359,363] value="ba" raw="\"ba\""
      arguments[7]: CallExpression[366,391]
        callee: MemberExpression[366,385]
          object: Literal[366,380] raw="/(?<x>.)\\k<x>/"
          property: Identifier[381,385] name="test"
        arguments: Literal[386,390] value="aa" raw="\"aa\""
```

## prints {"mode":"beautify"}: code

```
var date = /(?<year>\d{4})-(?<month>\d\d)/u;
var _a = date.exec("on 2026-12").groups, year = _a.year, month = _a.month;
console.log(
  year,
  month,
  "2026-12".replace(date, "$<month>/$<year>"),
  /a.b/s.test("a\nb"),
  /^.$/u.test("😀"),
  "😀".length,
  /a/y.test("ba"),
  /(?<x>.)\k<x>/.test("aa")
);
```

## prints {"mode":"minify"}: code

```
var date=/(?<year>\d{4})-(?<month>\d\d)/u;var _a=date.exec("on 2026-12").groups,year=_a.year,month=_a.month;console.log(year,month,"2026-12".replace(date,"$<month>/$<year>"),/a.b/s.test("a\nb"),/^.$/u.test("😀"),"😀".length,/a/y.test("ba"),/(?<x>.)\k<x>/.test("aa"));
```

## prints {"mode":"minify","module":false,"ecma":2020,"compress":{"ecma":2020}}: code

```
var date=/(?<year>\d{4})-(?<month>\d\d)/u,_a=date.exec(`on 2026-12`).groups,year=_a.year,month=_a.month;console.log(year,month,`2026-12`.replace(date,`$<month>/$<year>`),/a.b/s.test(`a\nb`),/^.$/u.test(`😀`),2,/a/y.test(`ba`),/(?<x>.)\k<x>/.test(`aa`));
```

## prints {"mode":"minify","module":false,"ecma":2020,"toplevel":true,"compress":{"ecma":2020,"passes":2}}: code

```
var e=/(?<year>\d{4})-(?<month>\d\d)/u,a=e.exec(`on 2026-12`).groups;console.log(a.year,a.month,`2026-12`.replace(e,`$<month>/$<year>`),/a.b/s.test(`a\nb`),/^.$/u.test(`😀`),2,/a/y.test(`ba`),/(?<x>.)\k<x>/.test(`aa`));
```

## prints {"mode":"minify","module":false,"ecma":5,"mangle":false,"compress":{"ecma":5,"pure_getters":false,"pure_conversions":false}}: code

```
var date=/(?<year>\d{4})-(?<month>\d\d)/u,_a=date.exec("on 2026-12").groups,year=_a.year,month=_a.month;console.log(year,month,"2026-12".replace(date,"$<month>/$<year>"),/a.b/s.test("a\nb"),/^.$/u.test("😀"),2,/a/y.test("ba"),/(?<x>.)\k<x>/.test("aa"));
```

## prints {"mode":"copy"}: code

```
// _shared/downlevel/regular-expressions.js compiled by TypeScript 5.9.3, target es5.
var date = /(?<year>\d{4})-(?<month>\d\d)/u;
var _a = date.exec("on 2026-12").groups, year = _a.year, month = _a.month;
console.log(year, month, "2026-12".replace(date, "$<month>/$<year>"), /a.b/s.test("a\nb"), /^.$/u.test("\uD83D\uDE00"), "\uD83D\uDE00".length, /a/y.test("ba"), /(?<x>.)\k<x>/.test("aa"));

```
