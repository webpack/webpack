## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] name[19,20] ?[21,22] name[23,30] .[30,31] name[31,34] ([34,35] name[35,36] )[36,37] :[38,39] name[40,47] .[47,48] name[48,51] ([51,52] name[52,56] .[56,57] name[57,66] ([66,67] name[67,68] )[68,69] )[69,70] ;[70,71] }[72,73] function[74,82] name[83,84] ([84,85] name[85,86] )[86,87] {[88,89] return[90,96] name[97,98] ?[99,100] name[101,105] .[105,106] name[106,109] ([109,110] num[110,111] ,[111,112] name[113,114] )[114,115] :[116,117] name[118,122] .[122,123] name[123,126] ([126,127] num[127,128] ,[128,129] name[130,131] )[131,132] ;[132,133] }[134,135] function[136,144] name[145,146] ([146,147] name[147,148] ,[148,149] name[150,151] )[151,152] {[153,154] name[155,156] ?[157,158] name[159,160] .[160,161] name[161,164] ([164,165] num[165,166] )[166,167] :[168,169] name[170,171] .[171,172] name[172,175] ([175,176] num[176,177] )[177,178] ;[178,179] }[180,181] function[182,190] name[191,192] ([192,193] name[193,194] )[194,195] {[196,197] name[198,199] ([199,200] )[200,201] ?[202,203] name[204,211] .[211,212] name[212,215] ([215,216] num[216,217] )[217,218] :[219,220] name[221,228] .[228,229] name[229,232] ([232,233] num[233,234] )[234,235] ;[235,236] }[237,238] function[239,247] name[248,249] ([249,250] name[250,251] )[251,252] {[253,254] name[255,256] ?[257,258] name[259,266] [[266,267] name[267,268] ][268,269] ([269,270] num[270,271] )[271,272] :[273,274] name[275,282] [[282,283] name[283,284] ][284,285] ([285,286] num[286,287] )[287,288] ;[288,289] }[290,291] name[292,293] ([293,294] num[294,295] ,[295,296] {[297,298] name[299,300] :[300,301] num[302,303] }[304,305] )[305,306] ;[306,307] name[308,309] ([309,310] string[310,313|311,312]="x" )[313,314] ;[314,315] name[316,323] .[323,324] name[324,327] ([327,328] name[328,329] ([329,330] num[330,331] )[331,332] ,[332,333] name[334,335] ([335,336] num[336,337] )[337,338] )[338,339] ;[339,340] end=341
```

## parses: tree

```
Program[0,341] sourceType="module"
  body[0]: FunctionDeclaration[0,73]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="e"
    params[1]: Identifier[14,15] name="o"
    body: BlockStatement[17,73]
      body: ExpressionStatement[19,71]
        expression: ConditionalExpression[19,70]
          test: Identifier[19,20] name="e"
          consequent: CallExpression[23,37]
            callee: MemberExpression[23,34]
              object: Identifier[23,30] name="console"
              property: Identifier[31,34] name="log"
            arguments: Identifier[35,36] name="e"
          alternate: CallExpression[40,70]
            callee: MemberExpression[40,51]
              object: Identifier[40,47] name="console"
              property: Identifier[48,51] name="log"
            arguments: CallExpression[52,69]
              callee: MemberExpression[52,66]
                object: Identifier[52,56] name="JSON"
                property: Identifier[57,66] name="stringify"
              arguments: Identifier[67,68] name="o"
  body[1]: FunctionDeclaration[74,135]
    id: Identifier[83,84] name="g"
    params: Identifier[85,86] name="e"
    body: BlockStatement[88,135]
      body: ReturnStatement[90,133]
        argument: ConditionalExpression[97,132]
          test: Identifier[97,98] name="e"
          consequent: CallExpression[101,115]
            callee: MemberExpression[101,109]
              object: Identifier[101,105] name="Math"
              property: Identifier[106,109] name="max"
            arguments[0]: Literal[110,111] value=1 raw="1"
            arguments[1]: Identifier[113,114] name="e"
          alternate: CallExpression[118,132]
            callee: MemberExpression[118,126]
              object: Identifier[118,122] name="Math"
              property: Identifier[123,126] name="max"
            arguments[0]: Literal[127,128] value=2 raw="2"
            arguments[1]: Identifier[130,131] name="e"
  body[2]: FunctionDeclaration[136,181]
    id: Identifier[145,146] name="h"
    params[0]: Identifier[147,148] name="e"
    params[1]: Identifier[150,151] name="o"
    body: BlockStatement[153,181]
      body: ExpressionStatement[155,179]
        expression: ConditionalExpression[155,178]
          test: Identifier[155,156] name="e"
          consequent: CallExpression[159,167]
            callee: MemberExpression[159,164]
              object: Identifier[159,160] name="o"
              property: Identifier[161,164] name="log"
            arguments: Literal[165,166] value=1 raw="1"
          alternate: CallExpression[170,178]
            callee: MemberExpression[170,175]
              object: Identifier[170,171] name="o"
              property: Identifier[172,175] name="log"
            arguments: Literal[176,177] value=2 raw="2"
  body[3]: FunctionDeclaration[182,238]
    id: Identifier[191,192] name="k"
    params: Identifier[193,194] name="e"
    body: BlockStatement[196,238]
      body: ExpressionStatement[198,236]
        expression: ConditionalExpression[198,235]
          test: CallExpression[198,201]
            callee: Identifier[198,199] name="e"
          consequent: CallExpression[204,218]
            callee: MemberExpression[204,215]
              object: Identifier[204,211] name="console"
              property: Identifier[212,215] name="log"
            arguments: Literal[216,217] value=1 raw="1"
          alternate: CallExpression[221,235]
            callee: MemberExpression[221,232]
              object: Identifier[221,228] name="console"
              property: Identifier[229,232] name="log"
            arguments: Literal[233,234] value=2 raw="2"
  body[4]: FunctionDeclaration[239,291]
    id: Identifier[248,249] name="l"
    params: Identifier[250,251] name="e"
    body: BlockStatement[253,291]
      body: ExpressionStatement[255,289]
        expression: ConditionalExpression[255,288]
          test: Identifier[255,256] name="e"
          consequent: CallExpression[259,272]
            callee: MemberExpression[259,269] computed
              object: Identifier[259,266] name="console"
              property: Identifier[267,268] name="e"
            arguments: Literal[270,271] value=1 raw="1"
          alternate: CallExpression[275,288]
            callee: MemberExpression[275,285] computed
              object: Identifier[275,282] name="console"
              property: Identifier[283,284] name="e"
            arguments: Literal[286,287] value=2 raw="2"
  body[5]: ExpressionStatement[292,307]
    expression: CallExpression[292,306]
      callee: Identifier[292,293] name="f"
      arguments[0]: Literal[294,295] value=0 raw="0"
      arguments[1]: ObjectExpression[297,305]
        properties: Property[299,303] kind="init"
          key: Identifier[299,300] name="a"
          value: Literal[302,303] value=1 raw="1"
  body[6]: ExpressionStatement[308,315]
    expression: CallExpression[308,314]
      callee: Identifier[308,309] name="f"
      arguments: Literal[310,313] value="x" raw="\"x\""
  body[7]: ExpressionStatement[316,340]
    expression: CallExpression[316,339]
      callee: MemberExpression[316,327]
        object: Identifier[316,323] name="console"
        property: Identifier[324,327] name="log"
      arguments[0]: CallExpression[328,332]
        callee: Identifier[328,329] name="g"
        arguments: Literal[330,331] value=5 raw="5"
      arguments[1]: CallExpression[334,338]
        callee: Identifier[334,335] name="g"
        arguments: Literal[336,337] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(e, o) {
  e ? console.log(e) : console.log(JSON.stringify(o));
}
function g(e) {
  return e ? Math.max(1, e) : Math.max(2, e);
}
function h(e, o) {
  e ? o.log(1) : o.log(2);
}
function k(e) {
  e() ? console.log(1) : console.log(2);
}
function l(e) {
  e ? console[e](1) : console[e](2);
}
f(0, { a: 1 });
f("x");
console.log(g(5), g(0));
```

## prints {"mode":"minify"}: code

```
function f(e,o){e?console.log(e):console.log(JSON.stringify(o))}function g(e){return e?Math.max(1,e):Math.max(2,e)}function h(e,o){e?o.log(1):o.log(2)}function k(e){e()?console.log(1):console.log(2)}function l(e){e?console[e](1):console[e](2)}f(0,{a:1});f("x");console.log(g(5),g(0));
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function f(e,o){console.log(e||JSON.stringify(o))}function g(e){return Math.max(e?1:2,e)}function h(e,o){e?o.log(1):o.log(2)}function k(e){e()?console.log(1):console.log(2)}function l(e){e?console[e](1):console[e](2)}f(0,{a:1}),f(`x`),console.log(g(5),g(0));
```

## prints {"mode":"copy"}: code

```
function f(e, o) { e ? console.log(e) : console.log(JSON.stringify(o)); }
function g(e) { return e ? Math.max(1, e) : Math.max(2, e); }
function h(e, o) { e ? o.log(1) : o.log(2); }
function k(e) { e() ? console.log(1) : console.log(2); }
function l(e) { e ? console[e](1) : console[e](2); }
f(0, { a: 1 });
f("x");
console.log(g(5), g(0));

```
