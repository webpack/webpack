## tokenizes: tokens

```
comment[0,21|2,21|0,2]// ([22,23] name[23,24] ?.[24,26] name[26,27] )[27,28] `[31,32] template[32,32] `[32,33] ;[33,34] ([35,36] name[36,37] .[37,38] name[38,39] ?.[39,41] name[41,42] )[42,43] `[46,47] template[47,47] `[47,48] ;[48,49] ([50,51] name[51,52] ?.[52,54] name[54,55] .[55,56] name[56,57] )[57,58] `[61,62] template[62,62] `[62,63] ;[63,64] ([65,66] name[66,67] [[67,68] name[68,69] ?.[69,71] name[71,72] ][72,73] )[73,74] `[77,78] template[78,78] `[78,79] ;[79,80] ([81,82] ([82,83] name[83,84] ?.[84,86] name[86,87] )[87,88] .[88,89] name[89,90] )[90,91] `[94,95] template[95,95] `[95,96] ;[96,97] ([98,99] name[99,100] [[100,101] name[101,102] ?.[102,104] ([104,105] )[105,106] ][106,107] )[107,108] `[111,112] template[112,112] `[112,113] ;[113,114] ([115,116] ([116,117] name[117,118] ?.[118,120] name[120,121] )[121,122] .[122,123] name[123,124] )[124,125] `[128,129] template[129,129] `[129,130] ;[130,131] ([132,133] ([133,134] name[134,135] ?.[135,137] ([137,138] )[138,139] )[139,140] .[140,141] name[141,142] )[142,143] `[146,147] template[147,147] `[147,148] ;[148,149] comment[151,170|153,170|151,153]// ([171,172] name[172,173] ?.[173,175] ([175,176] )[176,177] )[177,178] `[181,182] template[182,182] `[182,183] ;[183,184] ([185,186] name[186,187] .[187,188] name[188,189] .[189,190] name[190,191] ?.[191,193] ([193,194] )[194,195] )[195,196] `[199,200] template[200,200] `[200,201] ;[201,202] ([203,204] name[204,205] .[205,206] name[206,207] ?.[207,209] name[209,210] ([210,211] )[211,212] )[212,213] `[216,217] template[217,217] `[217,218] ;[218,219] ([220,221] name[221,222] ?.[222,224] name[224,225] .[225,226] name[226,227] ([227,228] )[228,229] )[229,230] `[233,234] template[234,234] `[234,235] ;[235,236] ([237,238] name[238,239] ([239,240] name[240,241] ?.[241,243] name[243,244] )[244,245] )[245,246] `[249,250] template[250,250] `[250,251] ;[251,252] ([253,254] ([254,255] name[255,256] ?.[256,258] name[258,259] )[259,260] ([260,261] )[261,262] )[262,263] `[266,267] template[267,267] `[267,268] ;[268,269] ([270,271] ([271,272] name[272,273] ?.[273,275] ([275,276] )[276,277] )[277,278] ([278,279] )[279,280] )[280,281] `[284,285] template[285,285] `[285,286] ;[286,287] comment[290,313|292,313|290,292]// ([314,315] ([315,316] name[316,317] ?.[317,319] name[319,320] )[320,321] ?.[321,323] name[323,324] )[324,325] `[327,328] template[328,328] `[328,329] ;[329,330] end=331
```

## parses: tree

```
Program[0,331] sourceType="module"
  body[0]: ExpressionStatement[22,34]
    expression: TaggedTemplateExpression[22,33]
      tag: ChainExpression[23,27]
        expression: MemberExpression[23,27] optional
          object: Identifier[23,24] name="a"
          property: Identifier[26,27] name="b"
      quasi: TemplateLiteral[31,33]
        quasis: TemplateElement[32,32] value={"raw":"","cooked":""} tail
  body[1]: ExpressionStatement[35,49]
    expression: TaggedTemplateExpression[35,48]
      tag: ChainExpression[36,42]
        expression: MemberExpression[36,42] optional
          object: MemberExpression[36,39]
            object: Identifier[36,37] name="a"
            property: Identifier[38,39] name="b"
          property: Identifier[41,42] name="c"
      quasi: TemplateLiteral[46,48]
        quasis: TemplateElement[47,47] value={"raw":"","cooked":""} tail
  body[2]: ExpressionStatement[50,64]
    expression: TaggedTemplateExpression[50,63]
      tag: ChainExpression[51,57]
        expression: MemberExpression[51,57]
          object: MemberExpression[51,55] optional
            object: Identifier[51,52] name="a"
            property: Identifier[54,55] name="b"
          property: Identifier[56,57] name="c"
      quasi: TemplateLiteral[61,63]
        quasis: TemplateElement[62,62] value={"raw":"","cooked":""} tail
  body[3]: ExpressionStatement[65,80]
    expression: TaggedTemplateExpression[65,79]
      tag: MemberExpression[66,73] computed
        object: Identifier[66,67] name="a"
        property: ChainExpression[68,72]
          expression: MemberExpression[68,72] optional
            object: Identifier[68,69] name="b"
            property: Identifier[71,72] name="c"
      quasi: TemplateLiteral[77,79]
        quasis: TemplateElement[78,78] value={"raw":"","cooked":""} tail
  body[4]: ExpressionStatement[81,97]
    expression: TaggedTemplateExpression[81,96]
      tag: MemberExpression[82,90]
        object: ChainExpression[83,87]
          expression: MemberExpression[83,87] optional
            object: Identifier[83,84] name="a"
            property: Identifier[86,87] name="b"
        property: Identifier[89,90] name="c"
      quasi: TemplateLiteral[94,96]
        quasis: TemplateElement[95,95] value={"raw":"","cooked":""} tail
  body[5]: ExpressionStatement[98,114]
    expression: TaggedTemplateExpression[98,113]
      tag: MemberExpression[99,107] computed
        object: Identifier[99,100] name="a"
        property: ChainExpression[101,106]
          expression: CallExpression[101,106] optional
            callee: Identifier[101,102] name="b"
      quasi: TemplateLiteral[111,113]
        quasis: TemplateElement[112,112] value={"raw":"","cooked":""} tail
  body[6]: ExpressionStatement[115,131]
    expression: TaggedTemplateExpression[115,130]
      tag: MemberExpression[116,124]
        object: ChainExpression[117,121]
          expression: MemberExpression[117,121] optional
            object: Identifier[117,118] name="a"
            property: Identifier[120,121] name="b"
        property: Identifier[123,124] name="c"
      quasi: TemplateLiteral[128,130]
        quasis: TemplateElement[129,129] value={"raw":"","cooked":""} tail
  body[7]: ExpressionStatement[132,149]
    expression: TaggedTemplateExpression[132,148]
      tag: MemberExpression[133,142]
        object: ChainExpression[134,139]
          expression: CallExpression[134,139] optional
            callee: Identifier[134,135] name="a"
        property: Identifier[141,142] name="b"
      quasi: TemplateLiteral[146,148]
        quasis: TemplateElement[147,147] value={"raw":"","cooked":""} tail
  body[8]: ExpressionStatement[171,184]
    expression: TaggedTemplateExpression[171,183]
      tag: ChainExpression[172,177]
        expression: CallExpression[172,177] optional
          callee: Identifier[172,173] name="a"
      quasi: TemplateLiteral[181,183]
        quasis: TemplateElement[182,182] value={"raw":"","cooked":""} tail
  body[9]: ExpressionStatement[185,202]
    expression: TaggedTemplateExpression[185,201]
      tag: ChainExpression[186,195]
        expression: CallExpression[186,195] optional
          callee: MemberExpression[186,191]
            object: MemberExpression[186,189]
              object: Identifier[186,187] name="a"
              property: Identifier[188,189] name="b"
            property: Identifier[190,191] name="c"
      quasi: TemplateLiteral[199,201]
        quasis: TemplateElement[200,200] value={"raw":"","cooked":""} tail
  body[10]: ExpressionStatement[203,219]
    expression: TaggedTemplateExpression[203,218]
      tag: ChainExpression[204,212]
        expression: CallExpression[204,212]
          callee: MemberExpression[204,210] optional
            object: MemberExpression[204,207]
              object: Identifier[204,205] name="a"
              property: Identifier[206,207] name="b"
            property: Identifier[209,210] name="c"
      quasi: TemplateLiteral[216,218]
        quasis: TemplateElement[217,217] value={"raw":"","cooked":""} tail
  body[11]: ExpressionStatement[220,236]
    expression: TaggedTemplateExpression[220,235]
      tag: ChainExpression[221,229]
        expression: CallExpression[221,229]
          callee: MemberExpression[221,227]
            object: MemberExpression[221,225] optional
              object: Identifier[221,222] name="a"
              property: Identifier[224,225] name="b"
            property: Identifier[226,227] name="c"
      quasi: TemplateLiteral[233,235]
        quasis: TemplateElement[234,234] value={"raw":"","cooked":""} tail
  body[12]: ExpressionStatement[237,252]
    expression: TaggedTemplateExpression[237,251]
      tag: CallExpression[238,245]
        callee: Identifier[238,239] name="a"
        arguments: ChainExpression[240,244]
          expression: MemberExpression[240,244] optional
            object: Identifier[240,241] name="b"
            property: Identifier[243,244] name="c"
      quasi: TemplateLiteral[249,251]
        quasis: TemplateElement[250,250] value={"raw":"","cooked":""} tail
  body[13]: ExpressionStatement[253,269]
    expression: TaggedTemplateExpression[253,268]
      tag: CallExpression[254,262]
        callee: ChainExpression[255,259]
          expression: MemberExpression[255,259] optional
            object: Identifier[255,256] name="a"
            property: Identifier[258,259] name="b"
      quasi: TemplateLiteral[266,268]
        quasis: TemplateElement[267,267] value={"raw":"","cooked":""} tail
  body[14]: ExpressionStatement[270,287]
    expression: TaggedTemplateExpression[270,286]
      tag: CallExpression[271,280]
        callee: ChainExpression[272,277]
          expression: CallExpression[272,277] optional
            callee: Identifier[272,273] name="a"
      quasi: TemplateLiteral[284,286]
        quasis: TemplateElement[285,285] value={"raw":"","cooked":""} tail
  body[15]: ExpressionStatement[314,330]
    expression: TaggedTemplateExpression[314,329]
      tag: ChainExpression[315,324]
        expression: MemberExpression[315,324] optional
          object: ChainExpression[316,320]
            expression: MemberExpression[316,320] optional
              object: Identifier[316,317] name="a"
              property: Identifier[319,320] name="b"
          property: Identifier[323,324] name="c"
      quasi: TemplateLiteral[327,329]
        quasis: TemplateElement[328,328] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
(a?.b)``;
(a.b?.c)``;
(a?.b.c)``;
a[b?.c]``;
(a?.b).c``;
a[b?.()]``;
(a?.b).c``;
(a?.()).b``;
(a?.())``;
(a.b.c?.())``;
(a.b?.c())``;
(a?.b.c())``;
a(b?.c)``;
(a?.b)()``;
(a?.())()``;
((a?.b)?.c)``;
```

## prints {"mode":"minify"}: code

```
(a?.b)``;(a.b?.c)``;(a?.b.c)``;a[b?.c]``;(a?.b).c``;a[b?.()]``;(a?.b).c``;(a?.()).b``;(a?.())``;(a.b.c?.())``;(a.b?.c())``;(a?.b.c())``;a(b?.c)``;(a?.b)()``;(a?.())()``;((a?.b)?.c)``;
```

## prints {"mode":"copy"}: code

```
// Member expressions
(a?.b)   ``;
(a.b?.c)   ``;
(a?.b.c)   ``;
(a[b?.c])   ``;
((a?.b).c)   ``;
(a[b?.()])   ``;
((a?.b).c)   ``;
((a?.()).b)   ``;

// Call expressions
(a?.())   ``;
(a.b.c?.())   ``;
(a.b?.c())   ``;
(a?.b.c())   ``;
(a(b?.c))   ``;
((a?.b)())   ``;
((a?.())())   ``;


// In optional chaining
((a?.b)?.c)  ``;

```
