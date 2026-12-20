## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] !/~[20,21] num[21,22] ;[22,23] for[23,26] ([26,27] var[27,30] name[31,32] =[32,33] num[33,34] ;[34,35] name[35,36] </>/<=/>=[36,37] num[37,38] ;[38,39] name[39,40] ++/--[40,42] )[42,43] {[43,44] name[44,45] =[45,46] name[46,47] [[47,48] name[48,49] ][49,50] ==/!=/===/!==[50,53] !/~[53,54] num[54,55] ;[55,56] if[56,58] ([58,59] name[59,60] )[60,61] break[61,66] }[66,67] return[67,73] name[74,75] }[75,76] function[76,84] name[85,86] ([86,87] name[87,88] )[88,89] {[89,90] var[90,93] name[94,95] ;[95,96] name[96,97] =[97,98] name[98,99] .[99,100] name[100,101] ==/!=/===/!==[101,104] num[104,105] ;[105,106] if[106,108] ([108,109] name[109,110] )[110,111] return[111,117] ;[117,118] name[118,119] ([119,120] )[120,121] }[121,122] for[122,125] ([125,126] ;[126,127] name[127,128] ++/--[128,130] ;[130,131] )[131,132] {[132,133] if[133,135] ([135,136] name[136,137] )[137,138] break[138,143] ;[143,144] name[144,145] ([145,146] )[146,147] }[147,148] name[148,149] =[149,150] !/~[150,151] ([151,152] name[152,153] ++/--[153,155] )[155,156] ?[156,157] num[157,158] :[158,159] num[159,160] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: FunctionDeclaration[0,76]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="o"
    body: BlockStatement[13,76]
      body[0]: VariableDeclaration[14,23] kind="var"
        declarations: VariableDeclarator[18,22]
          id: Identifier[18,19] name="h"
          init: UnaryExpression[20,22] prefix operator="!"
            argument: Literal[21,22] value=1 raw="1"
      body[1]: ForStatement[23,67]
        init: VariableDeclaration[27,34] kind="var"
          declarations: VariableDeclarator[31,34]
            id: Identifier[31,32] name="i"
            init: Literal[33,34] value=0 raw="0"
        test: BinaryExpression[35,38] operator="<"
          left: Identifier[35,36] name="i"
          right: Literal[37,38] value=9 raw="9"
        update: UpdateExpression[39,42] operator="++"
          argument: Identifier[39,40] name="i"
        body: BlockStatement[43,67]
          body[0]: ExpressionStatement[44,56]
            expression: AssignmentExpression[44,55] operator="="
              left: Identifier[44,45] name="h"
              right: BinaryExpression[46,55] operator="==="
                left: MemberExpression[46,50] computed
                  object: Identifier[46,47] name="o"
                  property: Identifier[48,49] name="i"
                right: UnaryExpression[53,55] prefix operator="!"
                  argument: Literal[54,55] value=0 raw="0"
          body[1]: IfStatement[56,66]
            test: Identifier[59,60] name="h"
            consequent: BreakStatement[61,66]
      body[2]: ReturnStatement[67,75]
        argument: Identifier[74,75] name="h"
  body[1]: FunctionDeclaration[76,122]
    id: Identifier[85,86] name="g"
    params: Identifier[87,88] name="o"
    body: BlockStatement[89,122]
      body[0]: VariableDeclaration[90,96] kind="var"
        declarations: VariableDeclarator[94,95]
          id: Identifier[94,95] name="h"
      body[1]: ExpressionStatement[96,106]
        expression: AssignmentExpression[96,105] operator="="
          left: Identifier[96,97] name="h"
          right: BinaryExpression[98,105] operator="==="
            left: MemberExpression[98,101]
              object: Identifier[98,99] name="o"
              property: Identifier[100,101] name="a"
            right: Literal[104,105] value=1 raw="1"
      body[2]: IfStatement[106,118]
        test: Identifier[109,110] name="h"
        consequent: ReturnStatement[111,118]
      body[3]: ExpressionStatement[118,121]
        expression: CallExpression[118,121]
          callee: Identifier[118,119] name="k"
  body[2]: ForStatement[122,148]
    test: UpdateExpression[127,130] operator="--"
      argument: Identifier[127,128] name="i"
    body: BlockStatement[132,148]
      body[0]: IfStatement[133,144]
        test: Identifier[136,137] name="x"
        consequent: BreakStatement[138,144]
      body[1]: ExpressionStatement[144,147]
        expression: CallExpression[144,147]
          callee: Identifier[144,145] name="y"
  body[3]: ExpressionStatement[148,160]
    expression: AssignmentExpression[148,160] operator="="
      left: Identifier[148,149] name="x"
      right: ConditionalExpression[150,160]
        test: UnaryExpression[150,156] prefix operator="!"
          argument: UpdateExpression[152,155] operator="--"
            argument: Identifier[152,153] name="i"
        consequent: Literal[157,158] value=1 raw="1"
        alternate: Literal[159,160] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(o) {
  var h = !1;
  for (var i = 0; i < 9; i++) {
    h = o[i] === !0;
    if (h) break;
  }
  return h;
}
function g(o) {
  var h;
  h = o.a === 1;
  if (h) return;
  k();
}
for (;i--;) {
  if (x) break;
  y();
}
x = !i-- ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
function f(o){var h=!1;for(var i=0;i<9;i++){h=o[i]===!0;if(h)break}return h}function g(o){var h;h=o.a===1;if(h)return;k()}for(;i--;){if(x)break;y()}x=!i--?1:2;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
function f(o){for(var h=!1,i=0;i<9&&!(h=o[i]===!0);i++);return h}function g(o){o.a===1||k()}for(;i--&&!x;)y();x=i--?2:1;
```

## prints {"mode":"copy"}: code

```
function f(o){var h=!1;for(var i=0;i<9;i++){h=o[i]===!0;if(h)break}return h}function g(o){var h;h=o.a===1;if(h)return;k()}for(;i--;){if(x)break;y()}x=!(i--)?1:2
```
