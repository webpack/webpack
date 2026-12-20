## tokenizes: tokens

```
name[0,4] .[4,5] name[5,9] `[9,10] template[10,29] ${[29,31] num[31,32] }[32,33] template[33,41] ${[41,43] [[43,44] {[44,45] name[46,51] :[51,52] num[53,54] ,[54,55] name[56,59] :[59,60] num[61,63] }[64,65] ][65,66] }[66,67] template[67,70] ${[70,72] [[72,73] num[73,74] ,[74,75] num[75,76] ,[76,77] num[77,78] ,[78,79] num[79,80] ,[80,81] num[81,82] ,[82,83] num[83,84] ,[84,85] num[85,86] ,[86,87] num[87,88] ][88,89] }[89,90] template[90,91] ${[91,93] num[93,94] }[94,95] template[95,97] ${[97,99] [[99,100] {[100,101] name[102,107] :[107,108] num[109,110] ,[110,111] name[112,115] :[115,116] num[117,119] }[120,121] ][121,122] }[122,123] template[123,126] ${[126,128] [[128,129] string[129,135|130,134]="test" ,[135,136] string[137,145|138,144]="string" ,[145,146] string[147,152|148,151]="for" ,[152,153] string[154,164|155,163]="prettier" ][164,165] }[165,166] template[166,167] ${[167,169] num[169,170] }[170,171] template[171,179] ${[179,181] [[181,182] {[182,183] name[184,189] :[189,190] num[191,192] ,[192,193] name[194,197] :[197,198] num[199,201] }[202,203] ][203,204] }[204,205] template[205,208] ${[208,210] [[210,211] ][211,212] }[212,213] template[213,214] ${[214,216] num[216,217] }[217,218] template[218,221] ${[221,223] [[223,224] {[224,225] name[226,231] :[231,232] num[233,234] ,[234,235] name[236,239] :[239,240] num[241,242] }[243,244] ,[244,245] {[245,246] name[247,252] :[252,253] num[254,256] ,[256,257] name[258,261] :[261,262] num[263,265] }[266,267] ,[267,268] ][268,269] }[269,270] template[270,273] ${[273,275] [[275,276] ][276,277] }[277,278] template[278,279] `[279,280] ([280,281] string[281,295|282,294]="example test" ,[295,296] ([297,298] {[298,299] name[299,300] ,[300,301] name[302,303] ,[303,304] name[305,306] }[306,307] )[307,308] =>[309,311] {[312,313] }[313,314] )[314,315] name[318,322] .[322,323] name[323,327] `[327,328] template[328,334] ${[334,336] [[336,337] {[337,338] name[339,340] :[340,341] num[342,343] ,[343,344] name[345,346] :[346,347] num[348,349] }[350,351] ,[351,352] {[352,353] name[354,355] :[355,356] num[357,359] ,[359,360] name[361,362] :[362,363] num[364,366] }[367,368] ][368,369] }[369,370] template[370,373] ${[373,375] [[375,376] {[376,377] name[378,383] :[383,384] num[385,386] ,[386,387] name[388,391] :[391,392] num[393,394] }[395,396] ,[396,397] {[397,398] name[399,404] :[404,405] num[406,408] ,[408,409] name[410,413] :[413,414] num[415,417] }[418,419] ,[419,420] {[421,422] name[423,428] :[428,429] num[430,432] ,[432,433] name[434,437] :[437,438] num[439,441] }[442,443] ,[443,444] ][444,445] }[445,446] template[446,449] `[449,450] ([450,451] string[451,465|452,464]="example test" ,[465,466] ([467,468] {[468,469] name[469,470] ,[470,471] name[472,473] ,[473,474] name[475,476] }[476,477] )[477,478] =>[479,481] {[482,483] }[483,484] )[484,485] end=486
```

## parses: tree

```
Program[0,486] sourceType="module"
  body[0]: ExpressionStatement[0,315]
    expression: CallExpression[0,315]
      callee: TaggedTemplateExpression[0,280]
        tag: MemberExpression[0,9]
          object: Identifier[0,4] name="test"
          property: Identifier[5,9] name="each"
        quasi: TemplateLiteral[9,280]
          quasis[0]: TemplateElement[10,29] value={"raw":"\na | b         | c\n","cooked":"\na | b         | c\n"}
          quasis[1]: TemplateElement[33,41] value={"raw":"      | ","cooked":"      | "}
          quasis[2]: TemplateElement[67,70] value={"raw":" | ","cooked":" | "}
          quasis[3]: TemplateElement[90,91] value={"raw":"\n","cooked":"\n"}
          quasis[4]: TemplateElement[95,97] value={"raw":"| ","cooked":"| "}
          quasis[5]: TemplateElement[123,126] value={"raw":" | ","cooked":" | "}
          quasis[6]: TemplateElement[166,167] value={"raw":"\n","cooked":"\n"}
          quasis[7]: TemplateElement[171,179] value={"raw":"      | ","cooked":"      | "}
          quasis[8]: TemplateElement[205,208] value={"raw":" | ","cooked":" | "}
          quasis[9]: TemplateElement[213,214] value={"raw":"\n","cooked":"\n"}
          quasis[10]: TemplateElement[218,221] value={"raw":" | ","cooked":" | "}
          quasis[11]: TemplateElement[270,273] value={"raw":" | ","cooked":" | "}
          quasis[12]: TemplateElement[278,279] value={"raw":"\n","cooked":"\n"} tail
          expressions[0]: Literal[31,32] value=1 raw="1"
          expressions[1]: ArrayExpression[43,66]
            elements: ObjectExpression[44,65]
              properties[0]: Property[46,54] kind="init"
                key: Identifier[46,51] name="start"
                value: Literal[53,54] value=5 raw="5"
              properties[1]: Property[56,63] kind="init"
                key: Identifier[56,59] name="end"
                value: Literal[61,63] value=15 raw="15"
          expressions[2]: ArrayExpression[72,89]
            elements[0]: Literal[73,74] value=1 raw="1"
            elements[1]: Literal[75,76] value=2 raw="2"
            elements[2]: Literal[77,78] value=3 raw="3"
            elements[3]: Literal[79,80] value=4 raw="4"
            elements[4]: Literal[81,82] value=5 raw="5"
            elements[5]: Literal[83,84] value=6 raw="6"
            elements[6]: Literal[85,86] value=7 raw="7"
            elements[7]: Literal[87,88] value=8 raw="8"
          expressions[3]: Literal[93,94] value=1 raw="1"
          expressions[4]: ArrayExpression[99,122]
            elements: ObjectExpression[100,121]
              properties[0]: Property[102,110] kind="init"
                key: Identifier[102,107] name="start"
                value: Literal[109,110] value=5 raw="5"
              properties[1]: Property[112,119] kind="init"
                key: Identifier[112,115] name="end"
                value: Literal[117,119] value=15 raw="15"
          expressions[5]: ArrayExpression[128,165]
            elements[0]: Literal[129,135] value="test" raw="\"test\""
            elements[1]: Literal[137,145] value="string" raw="\"string\""
            elements[2]: Literal[147,152] value="for" raw="\"for\""
            elements[3]: Literal[154,164] value="prettier" raw="\"prettier\""
          expressions[6]: Literal[169,170] value=3 raw="3"
          expressions[7]: ArrayExpression[181,204]
            elements: ObjectExpression[182,203]
              properties[0]: Property[184,192] kind="init"
                key: Identifier[184,189] name="start"
                value: Literal[191,192] value=5 raw="5"
              properties[1]: Property[194,201] kind="init"
                key: Identifier[194,197] name="end"
                value: Literal[199,201] value=15 raw="15"
          expressions[8]: ArrayExpression[210,212]
          expressions[9]: Literal[216,217] value=4 raw="4"
          expressions[10]: ArrayExpression[223,269]
            elements[0]: ObjectExpression[224,244]
              properties[0]: Property[226,234] kind="init"
                key: Identifier[226,231] name="start"
                value: Literal[233,234] value=1 raw="1"
              properties[1]: Property[236,242] kind="init"
                key: Identifier[236,239] name="end"
                value: Literal[241,242] value=3 raw="3"
            elements[1]: ObjectExpression[245,267]
              properties[0]: Property[247,256] kind="init"
                key: Identifier[247,252] name="start"
                value: Literal[254,256] value=15 raw="15"
              properties[1]: Property[258,265] kind="init"
                key: Identifier[258,261] name="end"
                value: Literal[263,265] value=20 raw="20"
          expressions[11]: ArrayExpression[275,277]
      arguments[0]: Literal[281,295] value="example test" raw="\"example test\""
      arguments[1]: ArrowFunctionExpression[297,314]
        params: ObjectPattern[298,307]
          properties[0]: Property[299,300] shorthand kind="init"
            key: Identifier[299,300] name="a"
            value: Identifier[299,300] name="a"
          properties[1]: Property[302,303] shorthand kind="init"
            key: Identifier[302,303] name="b"
            value: Identifier[302,303] name="b"
          properties[2]: Property[305,306] shorthand kind="init"
            key: Identifier[305,306] name="c"
            value: Identifier[305,306] name="c"
        body: BlockStatement[312,314]
  body[1]: ExpressionStatement[318,485]
    expression: CallExpression[318,485]
      callee: TaggedTemplateExpression[318,450]
        tag: MemberExpression[318,327]
          object: Identifier[318,322] name="test"
          property: Identifier[323,327] name="each"
        quasi: TemplateLiteral[327,450]
          quasis[0]: TemplateElement[328,334] value={"raw":"\na | \n","cooked":"\na | \n"}
          quasis[1]: TemplateElement[370,373] value={"raw":"| \n","cooked":"| \n"}
          quasis[2]: TemplateElement[446,449] value={"raw":"| \n","cooked":"| \n"} tail
          expressions[0]: ArrayExpression[336,369]
            elements[0]: ObjectExpression[337,351]
              properties[0]: Property[339,343] kind="init"
                key: Identifier[339,340] name="a"
                value: Literal[342,343] value=1 raw="1"
              properties[1]: Property[345,349] kind="init"
                key: Identifier[345,346] name="b"
                value: Literal[348,349] value=3 raw="3"
            elements[1]: ObjectExpression[352,368]
              properties[0]: Property[354,359] kind="init"
                key: Identifier[354,355] name="c"
                value: Literal[357,359] value=15 raw="15"
              properties[1]: Property[361,366] kind="init"
                key: Identifier[361,362] name="d"
                value: Literal[364,366] value=20 raw="20"
          expressions[1]: ArrayExpression[375,445]
            elements[0]: ObjectExpression[376,396]
              properties[0]: Property[378,386] kind="init"
                key: Identifier[378,383] name="start"
                value: Literal[385,386] value=1 raw="1"
              properties[1]: Property[388,394] kind="init"
                key: Identifier[388,391] name="end"
                value: Literal[393,394] value=3 raw="3"
            elements[1]: ObjectExpression[397,419]
              properties[0]: Property[399,408] kind="init"
                key: Identifier[399,404] name="start"
                value: Literal[406,408] value=15 raw="15"
              properties[1]: Property[410,417] kind="init"
                key: Identifier[410,413] name="end"
                value: Literal[415,417] value=20 raw="20"
            elements[2]: ObjectExpression[421,443]
              properties[0]: Property[423,432] kind="init"
                key: Identifier[423,428] name="start"
                value: Literal[430,432] value=15 raw="15"
              properties[1]: Property[434,441] kind="init"
                key: Identifier[434,437] name="end"
                value: Literal[439,441] value=20 raw="20"
      arguments[0]: Literal[451,465] value="example test" raw="\"example test\""
      arguments[1]: ArrowFunctionExpression[467,484]
        params: ObjectPattern[468,477]
          properties[0]: Property[469,470] shorthand kind="init"
            key: Identifier[469,470] name="a"
            value: Identifier[469,470] name="a"
          properties[1]: Property[472,473] shorthand kind="init"
            key: Identifier[472,473] name="b"
            value: Identifier[472,473] name="b"
          properties[2]: Property[475,476] shorthand kind="init"
            key: Identifier[475,476] name="c"
            value: Identifier[475,476] name="c"
        body: BlockStatement[482,484]
```

## prints {"mode":"beautify"}: code

```
test.each`
a | b         | c
${1}      | ${[{ start: 5, end: 15 }]} | ${[1, 2, 3, 4, 5, 6, 7, 8]}
${1}| ${[{ start: 5, end: 15 }]} | ${["test", "string", "for", "prettier"]}
${3}      | ${[{ start: 5, end: 15 }]} | ${[]}
${4} | ${[{ start: 1, end: 3 }, { start: 15, end: 20 }]} | ${[]}
`("example test", ({ a, b, c }) => {});

test.each`
a | 
${[{ a: 1, b: 3 }, { c: 15, d: 20 }]}| 
${[{ start: 1, end: 3 }, { start: 15, end: 20 }, { start: 15, end: 20 }]}| 
`("example test", ({ a, b, c }) => {});
```

## prints {"mode":"minify"}: code

```
test.each`
a | b         | c
${1}      | ${[{start:5,end:15}]} | ${[1,2,3,4,5,6,7,8]}
${1}| ${[{start:5,end:15}]} | ${["test","string","for","prettier"]}
${3}      | ${[{start:5,end:15}]} | ${[]}
${4} | ${[{start:1,end:3},{start:15,end:20}]} | ${[]}
`("example test",({a,b,c})=>{});test.each`
a | 
${[{a:1,b:3},{c:15,d:20}]}| 
${[{start:1,end:3},{start:15,end:20},{start:15,end:20}]}| 
`("example test",({a,b,c})=>{});
```

## prints {"mode":"copy"}: code

```
test.each`
a | b         | c
${1}      | ${[{ start: 5, end: 15 }]} | ${[1,2,3,4,5,6,7,8]}
${1}| ${[{ start: 5, end: 15 }]} | ${["test", "string", "for", "prettier"]}
${3}      | ${[{ start: 5, end: 15 }]} | ${[]}
${4} | ${[{ start: 1, end: 3 },{ start: 15, end: 20 },]} | ${[]}
`("example test", ({a, b, c}) => {})


test.each`
a | 
${[{ a: 1, b: 3 },{ c: 15, d: 20 }]}| 
${[{ start: 1, end: 3 },{ start: 15, end: 20 }, { start: 15, end: 20 },]}| 
`("example test", ({a, b, c}) => {})

```
