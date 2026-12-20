## tokenizes: tokens

```
comment[0,21|2,21|0,2]// new[22,25] ([28,29] name[29,30] ?.[30,32] name[32,33] )[33,34] ([37,38] )[38,39] ;[39,40] new[41,44] ([47,48] name[48,49] .[49,50] name[50,51] ?.[51,53] name[53,54] )[54,55] ([58,59] )[59,60] ;[60,61] new[62,65] ([68,69] name[69,70] ?.[70,72] name[72,73] .[73,74] name[74,75] )[75,76] ([79,80] )[80,81] ;[81,82] new[83,86] ([89,90] name[90,91] [[91,92] name[92,93] ?.[93,95] name[95,96] ][96,97] )[97,98] ([101,102] )[102,103] ;[103,104] new[105,108] ([111,112] ([112,113] name[113,114] ?.[114,116] name[116,117] )[117,118] .[118,119] name[119,120] )[120,121] ([124,125] )[125,126] ;[126,127] new[128,131] ([134,135] name[135,136] [[136,137] name[137,138] ?.[138,140] ([140,141] )[141,142] ][142,143] )[143,144] ([147,148] )[148,149] ;[149,150] new[151,154] ([157,158] ([158,159] name[159,160] ?.[160,162] name[162,163] )[163,164] .[164,165] name[165,166] )[166,167] ([170,171] )[171,172] ;[172,173] new[174,177] ([180,181] ([181,182] name[182,183] ?.[183,185] ([185,186] )[186,187] )[187,188] .[188,189] name[189,190] )[190,191] ([194,195] )[195,196] ;[196,197] comment[199,218|201,218|199,201]// new[219,222] ([225,226] name[226,227] ?.[227,229] ([229,230] )[230,231] )[231,232] ([235,236] )[236,237] ;[237,238] new[239,242] ([245,246] name[246,247] .[247,248] name[248,249] .[249,250] name[250,251] ?.[251,253] ([253,254] )[254,255] )[255,256] ([259,260] )[260,261] ;[261,262] new[263,266] ([269,270] name[270,271] .[271,272] name[272,273] ?.[273,275] name[275,276] ([276,277] )[277,278] )[278,279] ([282,283] )[283,284] ;[284,285] new[286,289] ([292,293] name[293,294] ?.[294,296] name[296,297] .[297,298] name[298,299] ([299,300] )[300,301] )[301,302] ([305,306] )[306,307] ;[307,308] new[309,312] ([315,316] name[316,317] ([317,318] name[318,319] ?.[319,321] name[321,322] )[322,323] )[323,324] ([327,328] )[328,329] ;[329,330] new[331,334] ([337,338] ([338,339] name[339,340] ?.[340,342] name[342,343] )[343,344] ([344,345] )[345,346] )[346,347] ([350,351] )[351,352] ;[352,353] new[354,357] ([360,361] ([361,362] name[362,363] ?.[363,365] ([365,366] )[366,367] )[367,368] ([368,369] )[369,370] )[370,371] ([374,375] )[375,376] ;[376,377] comment[379,395|381,395|379,381]// new[396,399] name[400,403] ([403,404] name[404,405] ?.[405,407] name[407,408] )[408,409] ;[409,410] comment[412,435|414,435|412,414]// new[436,439] ([440,441] ([441,442] name[442,443] ?.[443,445] name[445,446] )[446,447] ?.[447,449] name[449,450] )[450,451] ([451,452] )[452,453] ;[453,454] end=455
```

## parses: tree

```
Program[0,455] sourceType="module"
  body[0]: ExpressionStatement[22,40]
    expression: NewExpression[22,39]
      callee: ChainExpression[29,33]
        expression: MemberExpression[29,33] optional
          object: Identifier[29,30] name="a"
          property: Identifier[32,33] name="b"
  body[1]: ExpressionStatement[41,61]
    expression: NewExpression[41,60]
      callee: ChainExpression[48,54]
        expression: MemberExpression[48,54] optional
          object: MemberExpression[48,51]
            object: Identifier[48,49] name="a"
            property: Identifier[50,51] name="b"
          property: Identifier[53,54] name="c"
  body[2]: ExpressionStatement[62,82]
    expression: NewExpression[62,81]
      callee: ChainExpression[69,75]
        expression: MemberExpression[69,75]
          object: MemberExpression[69,73] optional
            object: Identifier[69,70] name="a"
            property: Identifier[72,73] name="b"
          property: Identifier[74,75] name="c"
  body[3]: ExpressionStatement[83,104]
    expression: NewExpression[83,103]
      callee: MemberExpression[90,97] computed
        object: Identifier[90,91] name="a"
        property: ChainExpression[92,96]
          expression: MemberExpression[92,96] optional
            object: Identifier[92,93] name="b"
            property: Identifier[95,96] name="c"
  body[4]: ExpressionStatement[105,127]
    expression: NewExpression[105,126]
      callee: MemberExpression[112,120]
        object: ChainExpression[113,117]
          expression: MemberExpression[113,117] optional
            object: Identifier[113,114] name="a"
            property: Identifier[116,117] name="b"
        property: Identifier[119,120] name="c"
  body[5]: ExpressionStatement[128,150]
    expression: NewExpression[128,149]
      callee: MemberExpression[135,143] computed
        object: Identifier[135,136] name="a"
        property: ChainExpression[137,142]
          expression: CallExpression[137,142] optional
            callee: Identifier[137,138] name="b"
  body[6]: ExpressionStatement[151,173]
    expression: NewExpression[151,172]
      callee: MemberExpression[158,166]
        object: ChainExpression[159,163]
          expression: MemberExpression[159,163] optional
            object: Identifier[159,160] name="a"
            property: Identifier[162,163] name="b"
        property: Identifier[165,166] name="c"
  body[7]: ExpressionStatement[174,197]
    expression: NewExpression[174,196]
      callee: MemberExpression[181,190]
        object: ChainExpression[182,187]
          expression: CallExpression[182,187] optional
            callee: Identifier[182,183] name="a"
        property: Identifier[189,190] name="b"
  body[8]: ExpressionStatement[219,238]
    expression: NewExpression[219,237]
      callee: ChainExpression[226,231]
        expression: CallExpression[226,231] optional
          callee: Identifier[226,227] name="a"
  body[9]: ExpressionStatement[239,262]
    expression: NewExpression[239,261]
      callee: ChainExpression[246,255]
        expression: CallExpression[246,255] optional
          callee: MemberExpression[246,251]
            object: MemberExpression[246,249]
              object: Identifier[246,247] name="a"
              property: Identifier[248,249] name="b"
            property: Identifier[250,251] name="c"
  body[10]: ExpressionStatement[263,285]
    expression: NewExpression[263,284]
      callee: ChainExpression[270,278]
        expression: CallExpression[270,278]
          callee: MemberExpression[270,276] optional
            object: MemberExpression[270,273]
              object: Identifier[270,271] name="a"
              property: Identifier[272,273] name="b"
            property: Identifier[275,276] name="c"
  body[11]: ExpressionStatement[286,308]
    expression: NewExpression[286,307]
      callee: ChainExpression[293,301]
        expression: CallExpression[293,301]
          callee: MemberExpression[293,299]
            object: MemberExpression[293,297] optional
              object: Identifier[293,294] name="a"
              property: Identifier[296,297] name="b"
            property: Identifier[298,299] name="c"
  body[12]: ExpressionStatement[309,330]
    expression: NewExpression[309,329]
      callee: CallExpression[316,323]
        callee: Identifier[316,317] name="a"
        arguments: ChainExpression[318,322]
          expression: MemberExpression[318,322] optional
            object: Identifier[318,319] name="b"
            property: Identifier[321,322] name="c"
  body[13]: ExpressionStatement[331,353]
    expression: NewExpression[331,352]
      callee: CallExpression[338,346]
        callee: ChainExpression[339,343]
          expression: MemberExpression[339,343] optional
            object: Identifier[339,340] name="a"
            property: Identifier[342,343] name="b"
  body[14]: ExpressionStatement[354,377]
    expression: NewExpression[354,376]
      callee: CallExpression[361,370]
        callee: ChainExpression[362,367]
          expression: CallExpression[362,367] optional
            callee: Identifier[362,363] name="a"
  body[15]: ExpressionStatement[396,410]
    expression: NewExpression[396,409]
      callee: Identifier[400,403] name="Foo"
      arguments: ChainExpression[404,408]
        expression: MemberExpression[404,408] optional
          object: Identifier[404,405] name="a"
          property: Identifier[407,408] name="b"
  body[16]: ExpressionStatement[436,454]
    expression: NewExpression[436,453]
      callee: ChainExpression[441,450]
        expression: MemberExpression[441,450] optional
          object: ChainExpression[442,446]
            expression: MemberExpression[442,446] optional
              object: Identifier[442,443] name="a"
              property: Identifier[445,446] name="b"
          property: Identifier[449,450] name="c"
```

## prints {"mode":"beautify"}: code

```
new (a?.b)();
new (a.b?.c)();
new (a?.b.c)();
new a[b?.c]();
new (a?.b).c();
new (a[b?.()])();
new (a?.b).c();
new ((a?.()).b)();
new (a?.())();
new (a.b.c?.())();
new (a.b?.c())();
new (a?.b.c())();
new (a(b?.c))();
new ((a?.b)())();
new ((a?.())())();
new Foo(a?.b);
new ((a?.b)?.c)();
```

## prints {"mode":"minify"}: code

```
new(a?.b);new(a.b?.c);new(a?.b.c);new a[b?.c];new(a?.b).c;new(a[b?.()]);new(a?.b).c;new((a?.()).b);new(a?.());new(a.b.c?.());new(a.b?.c());new(a?.b.c());new(a(b?.c));new((a?.b)());new((a?.())());new Foo(a?.b);new((a?.b)?.c);
```

## prints {"mode":"copy"}: code

```
// Member expressions
new   (a?.b)   ();
new   (a.b?.c)   ();
new   (a?.b.c)   ();
new   (a[b?.c])   ();
new   ((a?.b).c)   ();
new   (a[b?.()])   ();
new   ((a?.b).c)   ();
new   ((a?.()).b)   ();

// Call expressions
new   (a?.())   ();
new   (a.b.c?.())   ();
new   (a.b?.c())   ();
new   (a?.b.c())   ();
new   (a(b?.c))   ();
new   ((a?.b)())   ();
new   ((a?.())())   ();

// Not `.callee`
new Foo(a?.b);

// In optional chaining
new ((a?.b)?.c)();

```
