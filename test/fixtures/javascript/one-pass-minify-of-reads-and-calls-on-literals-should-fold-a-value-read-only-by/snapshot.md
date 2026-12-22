## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] return[23,29] name[30,31] ==/!=/===/!==[31,33] null[33,37] ?[37,38] name[38,39] .[39,40] name[40,41] :[41,42] void[42,46] num[47,48] }[48,49] function[49,57] name[58,59] ([59,60] )[60,61] {[61,62] name[62,65] name[66,67] =[67,68] name[68,69] ([69,70] )[70,71] ;[71,72] return[72,78] name[79,80] ==/!=/===/!==[80,82] null[82,86] ?[86,87] void[87,91] num[92,93] :[93,94] name[94,95] ?.[95,97] name[97,98] .[98,99] name[99,100] [[100,101] name[101,102] ][102,103] ([103,104] name[104,105] )[105,106] }[106,107] function[107,115] name[116,117] ([117,118] name[118,119] )[119,120] {[120,121] return[121,127] name[128,129] ==/!=/===/!==[129,131] name[131,140] ?[140,141] name[141,142] .[142,143] name[143,144] :[144,145] name[145,154] }[154,155] function[155,163] name[164,165] ([165,166] )[166,167] {[167,168] name[168,171] name[172,173] =[173,174] name[174,175] .[175,176] name[176,177] ;[177,178] return[178,184] name[185,186] ==/!=/===/!==[186,188] null[188,192] ?[192,193] name[193,194] ([194,195] )[195,196] :[196,197] void[197,201] num[202,203] }[203,204] function[204,212] name[213,214] ([214,215] )[215,216] {[216,217] name[217,220] name[221,222] =[222,223] name[223,224] ([224,225] )[225,226] ;[226,227] return[227,233] null[234,238] ==/!=/===/!==[238,240] name[240,241] ?[241,242] name[242,243] ([243,244] num[244,245] )[245,246] :[246,247] void[247,251] num[252,253] }[253,254] function[254,262] name[263,264] ([264,265] )[265,266] {[266,267] name[267,270] name[271,272] =[272,273] name[273,274] .[274,275] name[275,276] ;[276,277] return[277,283] name[284,285] ==/!=/===/!==[285,287] null[287,291] ?[291,292] name[292,293] .[293,294] name[294,295] ([295,296] )[296,297] :[297,298] void[298,302] num[303,304] }[304,305] end=305
```

## parses: tree

```
Program[0,305] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,49]
      body[0]: VariableDeclaration[13,23] kind="let"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="a"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: ReturnStatement[23,48]
        argument: ConditionalExpression[30,48]
          test: BinaryExpression[30,37] operator="!="
            left: Identifier[30,31] name="a"
            right: Literal[33,37] raw="null"
          consequent: MemberExpression[38,41]
            object: Identifier[38,39] name="a"
            property: Identifier[40,41] name="b"
          alternate: UnaryExpression[42,48] prefix operator="void"
            argument: Literal[47,48] value=0 raw="0"
  body[1]: FunctionDeclaration[49,107]
    id: Identifier[58,59] name="h"
    body: BlockStatement[61,107]
      body[0]: VariableDeclaration[62,72] kind="let"
        declarations: VariableDeclarator[66,71]
          id: Identifier[66,67] name="a"
          init: CallExpression[68,71]
            callee: Identifier[68,69] name="g"
      body[1]: ReturnStatement[72,106]
        argument: ConditionalExpression[79,106]
          test: BinaryExpression[79,86] operator="=="
            left: Identifier[79,80] name="a"
            right: Literal[82,86] raw="null"
          consequent: UnaryExpression[87,93] prefix operator="void"
            argument: Literal[92,93] value=0 raw="0"
          alternate: ChainExpression[94,106]
            expression: CallExpression[94,106]
              callee: MemberExpression[94,103] computed
                object: MemberExpression[94,100]
                  object: MemberExpression[94,98] optional
                    object: Identifier[94,95] name="a"
                    property: Identifier[97,98] name="b"
                  property: Identifier[99,100] name="c"
                property: Identifier[101,102] name="d"
              arguments: Identifier[104,105] name="e"
  body[2]: FunctionDeclaration[107,155]
    id: Identifier[116,117] name="k"
    params: Identifier[118,119] name="a"
    body: BlockStatement[120,155]
      body: ReturnStatement[121,154]
        argument: ConditionalExpression[128,154]
          test: BinaryExpression[128,140] operator="!="
            left: Identifier[128,129] name="a"
            right: Identifier[131,140] name="undefined"
          consequent: MemberExpression[141,144]
            object: Identifier[141,142] name="a"
            property: Identifier[143,144] name="b"
          alternate: Identifier[145,154] name="undefined"
  body[3]: FunctionDeclaration[155,204]
    id: Identifier[164,165] name="l"
    body: BlockStatement[167,204]
      body[0]: VariableDeclaration[168,178] kind="let"
        declarations: VariableDeclarator[172,177]
          id: Identifier[172,173] name="a"
          init: MemberExpression[174,177]
            object: Identifier[174,175] name="o"
            property: Identifier[176,177] name="m"
      body[1]: ReturnStatement[178,203]
        argument: ConditionalExpression[185,203]
          test: BinaryExpression[185,192] operator="!="
            left: Identifier[185,186] name="a"
            right: Literal[188,192] raw="null"
          consequent: CallExpression[193,196]
            callee: Identifier[193,194] name="a"
          alternate: UnaryExpression[197,203] prefix operator="void"
            argument: Literal[202,203] value=0 raw="0"
  body[4]: FunctionDeclaration[204,254]
    id: Identifier[213,214] name="n"
    body: BlockStatement[216,254]
      body[0]: VariableDeclaration[217,227] kind="let"
        declarations: VariableDeclarator[221,226]
          id: Identifier[221,222] name="a"
          init: CallExpression[223,226]
            callee: Identifier[223,224] name="g"
      body[1]: ReturnStatement[227,253]
        argument: ConditionalExpression[234,253]
          test: BinaryExpression[234,241] operator="!="
            left: Literal[234,238] raw="null"
            right: Identifier[240,241] name="a"
          consequent: CallExpression[242,246]
            callee: Identifier[242,243] name="a"
            arguments: Literal[244,245] value=1 raw="1"
          alternate: UnaryExpression[247,253] prefix operator="void"
            argument: Literal[252,253] value=0 raw="0"
  body[5]: FunctionDeclaration[254,305]
    id: Identifier[263,264] name="p"
    body: BlockStatement[266,305]
      body[0]: VariableDeclaration[267,277] kind="let"
        declarations: VariableDeclarator[271,276]
          id: Identifier[271,272] name="a"
          init: MemberExpression[273,276]
            object: Identifier[273,274] name="o"
            property: Identifier[275,276] name="m"
      body[1]: ReturnStatement[277,304]
        argument: ConditionalExpression[284,304]
          test: BinaryExpression[284,291] operator="!="
            left: Identifier[284,285] name="a"
            right: Literal[287,291] raw="null"
          consequent: CallExpression[292,297]
            callee: MemberExpression[292,295]
              object: Identifier[292,293] name="a"
              property: Identifier[294,295] name="x"
          alternate: UnaryExpression[298,304] prefix operator="void"
            argument: Literal[303,304] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f() {
  let a = g();
  return a != null ? a.b : void 0;
}
function h() {
  let a = g();
  return a == null ? void 0 : a?.b.c[d](e);
}
function k(a) {
  return a != undefined ? a.b : undefined;
}
function l() {
  let a = o.m;
  return a != null ? a() : void 0;
}
function n() {
  let a = g();
  return null != a ? a(1) : void 0;
}
function p() {
  let a = o.m;
  return a != null ? a.x() : void 0;
}
```

## prints {"mode":"minify"}: code

```
function f(){let a=g();return a!=null?a.b:void 0}function h(){let a=g();return a==null?void 0:a?.b.c[d](e)}function k(a){return a!=undefined?a.b:undefined}function l(){let a=o.m;return a!=null?a():void 0}function n(){let a=g();return null!=a?a(1):void 0}function p(){let a=o.m;return a!=null?a.x():void 0}
```

## prints {"mode":"copy"}: code

```
function f(){let a=g();return a!=null?a.b:void 0}function h(){let a=g();return a==null?void 0:a?.b.c[d](e)}function k(a){return a!=undefined?a.b:undefined}function l(){let a=o.m;return a!=null?a():void 0}function n(){let a=g();return null!=a?a(1):void 0}function p(){let a=o.m;return a!=null?a.x():void 0}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function f(){return g()?.b}function h(){return g()?.b.c[d](e)}function k(a){return a?.b}function l(){let a=o.m;return a?.()}function n(){return g()?.(1)}function p(){return o.m?.x()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2019}: code

```
function f(){let a=g();return a!=null?a.b:void 0}function h(){let a=g();return a==null?void 0:a?.b.c[d](e)}function k(a){return a!=null?a.b:void 0}function l(){let a=o.m;return a!=null?a():void 0}function n(){let a=g();return a!=null?a(1):void 0}function p(){let a=o.m;return a!=null?a.x():void 0}
```
