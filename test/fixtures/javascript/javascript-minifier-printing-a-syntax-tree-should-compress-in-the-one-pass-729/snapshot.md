## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] name[16,17] =[18,19] name[20,21] ;[21,22] return[23,29] name[30,31] ([31,32] name[32,33] )[33,34] ;[34,35] }[36,37] function[38,46] name[47,48] ([48,49] name[49,50] )[50,51] {[52,53] return[54,60] ([61,62] name[62,63] =[64,65] name[66,67] )[67,68] ;[68,69] }[70,71] function[72,80] name[81,82] ([82,83] )[83,84] {[85,86] var[87,90] name[91,92] =[93,94] name[95,96] ([96,97] )[97,98] ;[98,99] name[100,101] =[102,103] name[104,105] ;[105,106] return[107,113] name[114,115] ;[115,116] }[117,118] function[119,127] name[128,129] ([129,130] name[130,131] )[131,132] {[133,134] name[135,136] _=[137,139] name[140,141] ;[141,142] return[143,149] name[150,151] ;[151,152] }[153,154] function[155,163] name[164,165] ([165,166] )[166,167] {[168,169] name[170,171] =[172,173] name[174,175] ;[175,176] }[177,178] function[179,187] name[188,189] ([189,190] name[190,191] )[191,192] {[193,194] var[195,198] name[199,200] =[201,202] name[203,212] ;[212,213] name[214,215] =[216,217] name[218,219] ;[219,220] return[221,227] name[228,229] ;[229,230] }[231,232] function[233,241] name[242,243] ([243,244] )[244,245] {[246,247] name[248,251] name[252,253] =[254,255] name[256,257] ([257,258] )[258,259] ;[259,260] name[261,262] =[263,264] name[265,266] ;[266,267] return[268,274] name[275,276] ;[276,277] }[278,279] function[280,288] name[289,290] ([290,291] name[291,292] )[292,293] {[294,295] with[296,300] ([301,302] name[302,303] )[303,304] name[305,306] =[307,308] name[309,310] ;[310,311] return[312,318] name[319,320] ;[320,321] }[322,323] function[324,332] name[333,334] ([334,335] name[335,336] )[336,337] {[338,339] var[340,343] name[344,345] ;[345,346] name[347,348] =[349,350] name[351,352] ;[352,353] return[354,360] name[361,362] ;[362,363] }[364,365] function[366,374] name[375,376] ([376,377] name[377,378] ,[378,379] name[380,381] )[381,382] {[383,384] name[385,386] ([386,387] name[387,388] =[389,390] name[391,392] )[392,393] ;[393,394] return[395,401] name[402,403] ;[403,404] }[405,406] function[407,415] name[416,417] ([417,418] name[418,419] )[419,420] {[421,422] if[423,425] ([426,427] name[427,428] =[429,430] name[431,432] )[432,433] return[434,440] ;[440,441] name[442,443] ([443,444] )[444,445] ;[445,446] }[447,448] function[449,457] name[458,459] ([459,460] name[460,461] )[461,462] {[463,464] with[465,469] ([470,471] name[471,472] )[472,473] ([474,475] function[475,483] ([484,485] )[485,486] {[487,488] name[489,490] =[491,492] name[493,494] ;[494,495] }[496,497] )[497,498] ([498,499] )[499,500] ;[500,501] return[502,508] name[509,510] ;[510,511] }[512,513] end=514
```

## parses: tree

```
Program[0,514] sourceType="script"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="a"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,37]
      body[0]: ExpressionStatement[16,22]
        expression: AssignmentExpression[16,21] operator="="
          left: Identifier[16,17] name="x"
          right: Identifier[20,21] name="x"
      body[1]: ReturnStatement[23,35]
        argument: CallExpression[30,34]
          callee: Identifier[30,31] name="g"
          arguments: Identifier[32,33] name="x"
  body[1]: FunctionDeclaration[38,71]
    id: Identifier[47,48] name="b"
    params: Identifier[49,50] name="x"
    body: BlockStatement[52,71]
      body: ReturnStatement[54,69]
        argument: AssignmentExpression[62,67] operator="="
          left: Identifier[62,63] name="x"
          right: Identifier[66,67] name="x"
  body[2]: FunctionDeclaration[72,118]
    id: Identifier[81,82] name="c"
    body: BlockStatement[85,118]
      body[0]: VariableDeclaration[87,99] kind="var"
        declarations: VariableDeclarator[91,98]
          id: Identifier[91,92] name="v"
          init: CallExpression[95,98]
            callee: Identifier[95,96] name="g"
      body[1]: ExpressionStatement[100,106]
        expression: AssignmentExpression[100,105] operator="="
          left: Identifier[100,101] name="v"
          right: Identifier[104,105] name="v"
      body[2]: ReturnStatement[107,116]
        argument: Identifier[114,115] name="v"
  body[3]: FunctionDeclaration[119,154]
    id: Identifier[128,129] name="d"
    params: Identifier[130,131] name="x"
    body: BlockStatement[133,154]
      body[0]: ExpressionStatement[135,142]
        expression: AssignmentExpression[135,141] operator="+="
          left: Identifier[135,136] name="x"
          right: Identifier[140,141] name="x"
      body[1]: ReturnStatement[143,152]
        argument: Identifier[150,151] name="x"
  body[4]: FunctionDeclaration[155,178]
    id: Identifier[164,165] name="e"
    body: BlockStatement[168,178]
      body: ExpressionStatement[170,176]
        expression: AssignmentExpression[170,175] operator="="
          left: Identifier[170,171] name="y"
          right: Identifier[174,175] name="y"
  body[5]: FunctionDeclaration[179,232]
    id: Identifier[188,189] name="f"
    params: Identifier[190,191] name="x"
    body: BlockStatement[193,232]
      body[0]: VariableDeclaration[195,213] kind="var"
        declarations: VariableDeclarator[199,212]
          id: Identifier[199,200] name="o"
          init: Identifier[203,212] name="arguments"
      body[1]: ExpressionStatement[214,220]
        expression: AssignmentExpression[214,219] operator="="
          left: Identifier[214,215] name="x"
          right: Identifier[218,219] name="x"
      body[2]: ReturnStatement[221,230]
        argument: Identifier[228,229] name="o"
  body[6]: FunctionDeclaration[233,279]
    id: Identifier[242,243] name="h"
    body: BlockStatement[246,279]
      body[0]: VariableDeclaration[248,260] kind="let"
        declarations: VariableDeclarator[252,259]
          id: Identifier[252,253] name="l"
          init: CallExpression[256,259]
            callee: Identifier[256,257] name="g"
      body[1]: ExpressionStatement[261,267]
        expression: AssignmentExpression[261,266] operator="="
          left: Identifier[261,262] name="l"
          right: Identifier[265,266] name="l"
      body[2]: ReturnStatement[268,277]
        argument: Identifier[275,276] name="l"
  body[7]: FunctionDeclaration[280,323]
    id: Identifier[289,290] name="i"
    params: Identifier[291,292] name="x"
    body: BlockStatement[294,323]
      body[0]: WithStatement[296,311]
        object: Identifier[302,303] name="o"
        body: ExpressionStatement[305,311]
          expression: AssignmentExpression[305,310] operator="="
            left: Identifier[305,306] name="x"
            right: Identifier[309,310] name="x"
      body[1]: ReturnStatement[312,321]
        argument: Identifier[319,320] name="x"
  body[8]: FunctionDeclaration[324,365]
    id: Identifier[333,334] name="j"
    params: Identifier[335,336] name="x"
    body: BlockStatement[338,365]
      body[0]: VariableDeclaration[340,346] kind="var"
        declarations: VariableDeclarator[344,345]
          id: Identifier[344,345] name="x"
      body[1]: ExpressionStatement[347,353]
        expression: AssignmentExpression[347,352] operator="="
          left: Identifier[347,348] name="x"
          right: Identifier[351,352] name="x"
      body[2]: ReturnStatement[354,363]
        argument: Identifier[361,362] name="x"
  body[9]: FunctionDeclaration[366,406]
    id: Identifier[375,376] name="k"
    params[0]: Identifier[377,378] name="x"
    params[1]: Identifier[380,381] name="y"
    body: BlockStatement[383,406]
      body[0]: ExpressionStatement[385,394]
        expression: CallExpression[385,393]
          callee: Identifier[385,386] name="g"
          arguments: AssignmentExpression[387,392] operator="="
            left: Identifier[387,388] name="x"
            right: Identifier[391,392] name="y"
      body[1]: ReturnStatement[395,404]
        argument: Identifier[402,403] name="x"
  body[10]: FunctionDeclaration[407,448]
    id: Identifier[416,417] name="l"
    params: Identifier[418,419] name="a"
    body: BlockStatement[421,448]
      body[0]: IfStatement[423,441]
        test: AssignmentExpression[427,432] operator="="
          left: Identifier[427,428] name="a"
          right: Identifier[431,432] name="a"
        consequent: ReturnStatement[434,441]
      body[1]: ExpressionStatement[442,446]
        expression: CallExpression[442,445]
          callee: Identifier[442,443] name="g"
  body[11]: FunctionDeclaration[449,513]
    id: Identifier[458,459] name="m"
    params: Identifier[460,461] name="x"
    body: BlockStatement[463,513]
      body[0]: WithStatement[465,501]
        object: Identifier[471,472] name="o"
        body: ExpressionStatement[474,501]
          expression: CallExpression[474,500]
            callee: FunctionExpression[475,497]
              body: BlockStatement[487,497]
                body: ExpressionStatement[489,495]
                  expression: AssignmentExpression[489,494] operator="="
                    left: Identifier[489,490] name="x"
                    right: Identifier[493,494] name="x"
      body[1]: ReturnStatement[502,511]
        argument: Identifier[509,510] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (8:16)
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
function a(n){return g(n)}function b(n){return n}function c(){var n=g();return n}function d(n){return n+=n}function e(){y=y}function f(n){return arguments,arguments}function h(){let n=g();return n}function i(x){with(o)x=x;return x}function j(n){n=n;return n}function k(n,t){return g(n=t),n}function l(n){if(!(n=n))g()}function m(x){with(o)x=x;return x}
```
