## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[6,7] ;[7,8] function[8,16] name[17,18] ([18,19] name[19,20] )[20,21] {[21,22] if[22,24] ([24,25] name[25,26] )[26,27] {[27,28] name[28,29] =[29,30] true[30,34] }[34,35] else[35,39] {[39,40] name[40,41] =[41,42] false[42,47] }[47,48] return[48,54] name[55,56] }[56,57] function[57,65] name[66,67] ([67,68] name[68,69] )[69,70] {[70,71] if[71,73] ([73,74] name[74,75] )[75,76] name[76,77] =[77,78] !/~[78,79] num[79,80] ;[80,81] else[81,85] name[86,87] =[87,88] !/~[88,89] num[89,90] ;[90,91] return[91,97] name[98,99] }[99,100] function[100,108] name[109,110] ([110,111] name[111,112] )[112,113] {[113,114] if[114,116] ([116,117] name[117,118] </>/<=/>=[118,119] num[119,120] )[120,121] name[121,122] =[122,123] !/~[123,124] num[124,125] ;[125,126] else[126,130] name[131,132] =[132,133] !/~[133,134] num[134,135] ;[135,136] return[136,142] name[143,144] }[144,145] function[145,153] name[154,155] ([155,156] name[156,157] )[157,158] {[158,159] if[159,161] ([161,162] name[162,163] =[163,164] name[164,165] ,[165,166] name[166,167] )[167,168] name[168,169] =[169,170] !/~[170,171] num[171,172] ;[172,173] else[173,177] name[178,179] =[179,180] !/~[180,181] num[181,182] ;[182,183] return[183,189] name[190,191] }[191,192] function[192,200] name[201,202] ([202,203] name[203,204] )[204,205] {[205,206] if[206,208] ([208,209] name[209,210] )[210,211] name[211,212] =[212,213] !/~[213,214] num[214,215] ;[215,216] else[216,220] name[221,222] =[222,223] !/~[223,224] num[224,225] ;[225,226] return[226,232] name[233,234] }[234,235] name[235,242] .[242,243] name[243,246] ([246,247] name[247,248] ([248,249] num[249,250] )[250,251] ,[251,252] name[252,253] ([253,254] num[254,255] )[255,256] ,[256,257] name[257,258] ([258,259] num[259,260] )[260,261] ,[261,262] name[262,263] ([263,264] num[264,265] )[265,266] ,[266,267] name[267,268] ([268,269] num[269,270] )[270,271] )[271,272] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
    declarations[1]: VariableDeclarator[6,7]
      id: Identifier[6,7] name="b"
  body[1]: FunctionDeclaration[8,57]
    id: Identifier[17,18] name="f"
    params: Identifier[19,20] name="c"
    body: BlockStatement[21,57]
      body[0]: IfStatement[22,48]
        test: Identifier[25,26] name="c"
        consequent: BlockStatement[27,35]
          body: ExpressionStatement[28,34]
            expression: AssignmentExpression[28,34] operator="="
              left: Identifier[28,29] name="a"
              right: Literal[30,34] value=true raw="true"
        alternate: BlockStatement[39,48]
          body: ExpressionStatement[40,47]
            expression: AssignmentExpression[40,47] operator="="
              left: Identifier[40,41] name="a"
              right: Literal[42,47] value=false raw="false"
      body[1]: ReturnStatement[48,56]
        argument: Identifier[55,56] name="a"
  body[2]: FunctionDeclaration[57,100]
    id: Identifier[66,67] name="g"
    params: Identifier[68,69] name="c"
    body: BlockStatement[70,100]
      body[0]: IfStatement[71,91]
        test: Identifier[74,75] name="c"
        consequent: ExpressionStatement[76,81]
          expression: AssignmentExpression[76,80] operator="="
            left: Identifier[76,77] name="a"
            right: UnaryExpression[78,80] prefix operator="!"
              argument: Literal[79,80] value=1 raw="1"
        alternate: ExpressionStatement[86,91]
          expression: AssignmentExpression[86,90] operator="="
            left: Identifier[86,87] name="a"
            right: UnaryExpression[88,90] prefix operator="!"
              argument: Literal[89,90] value=0 raw="0"
      body[1]: ReturnStatement[91,99]
        argument: Identifier[98,99] name="a"
  body[3]: FunctionDeclaration[100,145]
    id: Identifier[109,110] name="h"
    params: Identifier[111,112] name="c"
    body: BlockStatement[113,145]
      body[0]: IfStatement[114,136]
        test: BinaryExpression[117,120] operator="<"
          left: Identifier[117,118] name="c"
          right: Literal[119,120] value=1 raw="1"
        consequent: ExpressionStatement[121,126]
          expression: AssignmentExpression[121,125] operator="="
            left: Identifier[121,122] name="a"
            right: UnaryExpression[123,125] prefix operator="!"
              argument: Literal[124,125] value=0 raw="0"
        alternate: ExpressionStatement[131,136]
          expression: AssignmentExpression[131,135] operator="="
            left: Identifier[131,132] name="a"
            right: UnaryExpression[133,135] prefix operator="!"
              argument: Literal[134,135] value=1 raw="1"
      body[1]: ReturnStatement[136,144]
        argument: Identifier[143,144] name="a"
  body[4]: FunctionDeclaration[145,192]
    id: Identifier[154,155] name="k"
    params: Identifier[156,157] name="c"
    body: BlockStatement[158,192]
      body[0]: IfStatement[159,183]
        test: SequenceExpression[162,167]
          expressions[0]: AssignmentExpression[162,165] operator="="
            left: Identifier[162,163] name="b"
            right: Identifier[164,165] name="c"
          expressions[1]: Identifier[166,167] name="c"
        consequent: ExpressionStatement[168,173]
          expression: AssignmentExpression[168,172] operator="="
            left: Identifier[168,169] name="a"
            right: UnaryExpression[170,172] prefix operator="!"
              argument: Literal[171,172] value=0 raw="0"
        alternate: ExpressionStatement[178,183]
          expression: AssignmentExpression[178,182] operator="="
            left: Identifier[178,179] name="a"
            right: UnaryExpression[180,182] prefix operator="!"
              argument: Literal[181,182] value=1 raw="1"
      body[1]: ReturnStatement[183,191]
        argument: Identifier[190,191] name="a"
  body[5]: FunctionDeclaration[192,235]
    id: Identifier[201,202] name="m"
    params: Identifier[203,204] name="c"
    body: BlockStatement[205,235]
      body[0]: IfStatement[206,226]
        test: Identifier[209,210] name="c"
        consequent: ExpressionStatement[211,216]
          expression: AssignmentExpression[211,215] operator="="
            left: Identifier[211,212] name="a"
            right: UnaryExpression[213,215] prefix operator="!"
              argument: Literal[214,215] value=0 raw="0"
        alternate: ExpressionStatement[221,226]
          expression: AssignmentExpression[221,225] operator="="
            left: Identifier[221,222] name="b"
            right: UnaryExpression[223,225] prefix operator="!"
              argument: Literal[224,225] value=1 raw="1"
      body[1]: ReturnStatement[226,234]
        argument: Identifier[233,234] name="a"
  body[6]: ExpressionStatement[235,272]
    expression: CallExpression[235,272]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments[0]: CallExpression[247,251]
        callee: Identifier[247,248] name="f"
        arguments: Literal[249,250] value=2 raw="2"
      arguments[1]: CallExpression[252,256]
        callee: Identifier[252,253] name="g"
        arguments: Literal[254,255] value=2 raw="2"
      arguments[2]: CallExpression[257,261]
        callee: Identifier[257,258] name="h"
        arguments: Literal[259,260] value=2 raw="2"
      arguments[3]: CallExpression[262,266]
        callee: Identifier[262,263] name="k"
        arguments: Literal[264,265] value=0 raw="0"
      arguments[4]: CallExpression[267,271]
        callee: Identifier[267,268] name="m"
        arguments: Literal[269,270] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var a, b;
function f(c) {
  if (c) {
    a = true;
  } else {
    a = false;
  }
  return a;
}
function g(c) {
  if (c) a = !1; else a = !0;
  return a;
}
function h(c) {
  if (c < 1) a = !0; else a = !1;
  return a;
}
function k(c) {
  if (b = c, c) a = !0; else a = !1;
  return a;
}
function m(c) {
  if (c) a = !0; else b = !1;
  return a;
}
console.log(f(2), g(2), h(2), k(0), m(0));
```

## prints {"mode":"minify"}: code

```
var a,b;function f(c){if(c){a=true}else{a=false}return a}function g(c){if(c)a=!1;else a=!0;return a}function h(c){if(c<1)a=!0;else a=!1;return a}function k(c){if(b=c,c)a=!0;else a=!1;return a}function m(c){if(c)a=!0;else b=!1;return a}console.log(f(2),g(2),h(2),k(0),m(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a,b;function f(c){return a=!!c,a}function g(c){return a=!c,a}function h(c){return a=c<1,a}function k(c){return a=!!((b=c,c)),a}function m(c){return c?a=!0:b=!1,a}console.log(f(2),g(2),h(2),k(0),m(0));
```

## prints {"mode":"copy"}: code

```
var a,b;function f(c){if(c){a=true}else{a=false}return a}function g(c){if(c)a=!1;else a=!0;return a}function h(c){if(c<1)a=!0;else a=!1;return a}function k(c){if(b=c,c)a=!0;else a=!1;return a}function m(c){if(c)a=!0;else b=!1;return a}console.log(f(2),g(2),h(2),k(0),m(0))
```
