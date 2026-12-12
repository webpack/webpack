## tokenizes: tokens

```
comment[0,21|2,21|0,2]// ([22,23] name[23,24] ?.[24,26] name[26,27] )[27,28] .[31,32] name[32,35] ;[35,36] ([37,38] name[38,39] .[39,40] name[40,41] ?.[41,43] name[43,44] )[44,45] .[48,49] name[49,52] ;[52,53] ([54,55] name[55,56] ?.[56,58] name[58,59] .[59,60] name[60,61] )[61,62] .[65,66] name[66,69] ;[69,70] ([71,72] name[72,73] [[73,74] name[74,75] ?.[75,77] name[77,78] ][78,79] )[79,80] .[83,84] name[84,87] ;[87,88] ([89,90] ([90,91] name[91,92] ?.[92,94] name[94,95] )[95,96] .[96,97] name[97,98] )[98,99] .[102,103] name[103,106] ;[106,107] ([108,109] name[109,110] [[110,111] name[111,112] ?.[112,114] ([114,115] )[115,116] ][116,117] )[117,118] .[121,122] name[122,125] ;[125,126] ([127,128] ([128,129] name[129,130] ?.[130,132] name[132,133] )[133,134] .[134,135] name[135,136] )[136,137] .[140,141] name[141,144] ;[144,145] ([146,147] ([147,148] name[148,149] ?.[149,151] ([151,152] )[152,153] )[153,154] .[154,155] name[155,156] )[156,157] .[160,161] name[161,164] ;[164,165] comment[167,186|169,186|167,169]// ([187,188] name[188,189] ?.[189,191] ([191,192] )[192,193] )[193,194] .[197,198] name[198,201] ;[201,202] ([203,204] name[204,205] .[205,206] name[206,207] .[207,208] name[208,209] ?.[209,211] ([211,212] )[212,213] )[213,214] .[217,218] name[218,221] ;[221,222] ([223,224] name[224,225] .[225,226] name[226,227] ?.[227,229] name[229,230] ([230,231] )[231,232] )[232,233] .[236,237] name[237,240] ;[240,241] ([242,243] name[243,244] ?.[244,246] name[246,247] .[247,248] name[248,249] ([249,250] )[250,251] )[251,252] .[255,256] name[256,259] ;[259,260] ([261,262] name[262,263] ([263,264] name[264,265] ?.[265,267] name[267,268] )[268,269] )[269,270] .[273,274] name[274,277] ;[277,278] ([279,280] ([280,281] name[281,282] ?.[282,284] name[284,285] )[285,286] ([286,287] )[287,288] )[288,289] .[292,293] name[293,296] ;[296,297] ([298,299] ([299,300] name[300,301] ?.[301,303] ([303,304] )[304,305] )[305,306] ([306,307] )[307,308] )[308,309] .[312,313] name[313,316] ;[316,317] comment[319,335|321,335|319,321]// name[336,337] [[337,338] name[338,339] ?.[339,341] name[341,342] ][342,343] ;[343,344] comment[346,357|348,357|346,348]// ([358,359] name[359,360] ?.[360,362] name[362,363] )[363,364] [[367,368] name[368,371] ][371,372] ;[372,373] comment[375,398|377,398|375,377]// ([399,400] name[400,401] ?.[401,403] name[403,404] )[404,405] ?.[405,407] name[407,408] ;[408,409] ([410,411] name[411,412] ?.[412,414] name[414,415] )[415,416] .[416,417] name[417,418] ?.[418,420] name[420,421] ;[421,422] end=423
```

## parses: tree

```
Program[0,423] sourceType="module"
  body[0]: ExpressionStatement[22,36]
    expression: MemberExpression[22,35]
      object: ChainExpression[23,27]
        expression: MemberExpression[23,27] optional
          object: Identifier[23,24] name="a"
          property: Identifier[26,27] name="b"
      property: Identifier[32,35] name="foo"
  body[1]: ExpressionStatement[37,53]
    expression: MemberExpression[37,52]
      object: ChainExpression[38,44]
        expression: MemberExpression[38,44] optional
          object: MemberExpression[38,41]
            object: Identifier[38,39] name="a"
            property: Identifier[40,41] name="b"
          property: Identifier[43,44] name="c"
      property: Identifier[49,52] name="foo"
  body[2]: ExpressionStatement[54,70]
    expression: MemberExpression[54,69]
      object: ChainExpression[55,61]
        expression: MemberExpression[55,61]
          object: MemberExpression[55,59] optional
            object: Identifier[55,56] name="a"
            property: Identifier[58,59] name="b"
          property: Identifier[60,61] name="c"
      property: Identifier[66,69] name="foo"
  body[3]: ExpressionStatement[71,88]
    expression: MemberExpression[71,87]
      object: MemberExpression[72,79] computed
        object: Identifier[72,73] name="a"
        property: ChainExpression[74,78]
          expression: MemberExpression[74,78] optional
            object: Identifier[74,75] name="b"
            property: Identifier[77,78] name="c"
      property: Identifier[84,87] name="foo"
  body[4]: ExpressionStatement[89,107]
    expression: MemberExpression[89,106]
      object: MemberExpression[90,98]
        object: ChainExpression[91,95]
          expression: MemberExpression[91,95] optional
            object: Identifier[91,92] name="a"
            property: Identifier[94,95] name="b"
        property: Identifier[97,98] name="c"
      property: Identifier[103,106] name="foo"
  body[5]: ExpressionStatement[108,126]
    expression: MemberExpression[108,125]
      object: MemberExpression[109,117] computed
        object: Identifier[109,110] name="a"
        property: ChainExpression[111,116]
          expression: CallExpression[111,116] optional
            callee: Identifier[111,112] name="b"
      property: Identifier[122,125] name="foo"
  body[6]: ExpressionStatement[127,145]
    expression: MemberExpression[127,144]
      object: MemberExpression[128,136]
        object: ChainExpression[129,133]
          expression: MemberExpression[129,133] optional
            object: Identifier[129,130] name="a"
            property: Identifier[132,133] name="b"
        property: Identifier[135,136] name="c"
      property: Identifier[141,144] name="foo"
  body[7]: ExpressionStatement[146,165]
    expression: MemberExpression[146,164]
      object: MemberExpression[147,156]
        object: ChainExpression[148,153]
          expression: CallExpression[148,153] optional
            callee: Identifier[148,149] name="a"
        property: Identifier[155,156] name="b"
      property: Identifier[161,164] name="foo"
  body[8]: ExpressionStatement[187,202]
    expression: MemberExpression[187,201]
      object: ChainExpression[188,193]
        expression: CallExpression[188,193] optional
          callee: Identifier[188,189] name="a"
      property: Identifier[198,201] name="foo"
  body[9]: ExpressionStatement[203,222]
    expression: MemberExpression[203,221]
      object: ChainExpression[204,213]
        expression: CallExpression[204,213] optional
          callee: MemberExpression[204,209]
            object: MemberExpression[204,207]
              object: Identifier[204,205] name="a"
              property: Identifier[206,207] name="b"
            property: Identifier[208,209] name="c"
      property: Identifier[218,221] name="foo"
  body[10]: ExpressionStatement[223,241]
    expression: MemberExpression[223,240]
      object: ChainExpression[224,232]
        expression: CallExpression[224,232]
          callee: MemberExpression[224,230] optional
            object: MemberExpression[224,227]
              object: Identifier[224,225] name="a"
              property: Identifier[226,227] name="b"
            property: Identifier[229,230] name="c"
      property: Identifier[237,240] name="foo"
  body[11]: ExpressionStatement[242,260]
    expression: MemberExpression[242,259]
      object: ChainExpression[243,251]
        expression: CallExpression[243,251]
          callee: MemberExpression[243,249]
            object: MemberExpression[243,247] optional
              object: Identifier[243,244] name="a"
              property: Identifier[246,247] name="b"
            property: Identifier[248,249] name="c"
      property: Identifier[256,259] name="foo"
  body[12]: ExpressionStatement[261,278]
    expression: MemberExpression[261,277]
      object: CallExpression[262,269]
        callee: Identifier[262,263] name="a"
        arguments: ChainExpression[264,268]
          expression: MemberExpression[264,268] optional
            object: Identifier[264,265] name="b"
            property: Identifier[267,268] name="c"
      property: Identifier[274,277] name="foo"
  body[13]: ExpressionStatement[279,297]
    expression: MemberExpression[279,296]
      object: CallExpression[280,288]
        callee: ChainExpression[281,285]
          expression: MemberExpression[281,285] optional
            object: Identifier[281,282] name="a"
            property: Identifier[284,285] name="b"
      property: Identifier[293,296] name="foo"
  body[14]: ExpressionStatement[298,317]
    expression: MemberExpression[298,316]
      object: CallExpression[299,308]
        callee: ChainExpression[300,305]
          expression: CallExpression[300,305] optional
            callee: Identifier[300,301] name="a"
      property: Identifier[313,316] name="foo"
  body[15]: ExpressionStatement[336,344]
    expression: MemberExpression[336,343] computed
      object: Identifier[336,337] name="_"
      property: ChainExpression[338,342]
        expression: MemberExpression[338,342] optional
          object: Identifier[338,339] name="a"
          property: Identifier[341,342] name="b"
  body[16]: ExpressionStatement[358,373]
    expression: MemberExpression[358,372] computed
      object: ChainExpression[359,363]
        expression: MemberExpression[359,363] optional
          object: Identifier[359,360] name="a"
          property: Identifier[362,363] name="b"
      property: Identifier[368,371] name="foo"
  body[17]: ExpressionStatement[399,409]
    expression: ChainExpression[399,408]
      expression: MemberExpression[399,408] optional
        object: ChainExpression[400,404]
          expression: MemberExpression[400,404] optional
            object: Identifier[400,401] name="a"
            property: Identifier[403,404] name="b"
        property: Identifier[407,408] name="c"
  body[18]: ExpressionStatement[410,422]
    expression: ChainExpression[410,421]
      expression: MemberExpression[410,421] optional
        object: MemberExpression[410,418]
          object: ChainExpression[411,415]
            expression: MemberExpression[411,415] optional
              object: Identifier[411,412] name="a"
              property: Identifier[414,415] name="b"
          property: Identifier[417,418] name="c"
        property: Identifier[420,421] name="d"
```

## prints {"mode":"beautify"}: code

```
(a?.b).foo;
(a.b?.c).foo;
(a?.b.c).foo;
a[b?.c].foo;
(a?.b).c.foo;
a[b?.()].foo;
(a?.b).c.foo;
(a?.()).b.foo;
(a?.()).foo;
(a.b.c?.()).foo;
(a.b?.c()).foo;
(a?.b.c()).foo;
a(b?.c).foo;
(a?.b)().foo;
(a?.())().foo;
_[a?.b];
(a?.b)[foo];
(a?.b)?.c;
(a?.b).c?.d;
```

## prints {"mode":"minify"}: code

```
(a?.b).foo;(a.b?.c).foo;(a?.b.c).foo;a[b?.c].foo;(a?.b).c.foo;a[b?.()].foo;(a?.b).c.foo;(a?.()).b.foo;(a?.()).foo;(a.b.c?.()).foo;(a.b?.c()).foo;(a?.b.c()).foo;a(b?.c).foo;(a?.b)().foo;(a?.())().foo;_[a?.b];(a?.b)[foo];(a?.b)?.c;(a?.b).c?.d;
```

## prints {"mode":"copy"}: code

```
// Member expressions
(a?.b)   .foo;
(a.b?.c)   .foo;
(a?.b.c)   .foo;
(a[b?.c])   .foo;
((a?.b).c)   .foo;
(a[b?.()])   .foo;
((a?.b).c)   .foo;
((a?.()).b)   .foo;

// Call expressions
(a?.())   .foo;
(a.b.c?.())   .foo;
(a.b?.c())   .foo;
(a?.b.c())   .foo;
(a(b?.c))   .foo;
((a?.b)())   .foo;
((a?.())())   .foo;

// Not `.object`
_[a?.b];

// Computed
(a?.b)   [foo];

// In optional chaining
(a?.b)?.c;
(a?.b).c?.d;

```
