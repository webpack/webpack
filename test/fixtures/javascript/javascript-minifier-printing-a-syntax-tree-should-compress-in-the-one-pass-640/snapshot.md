## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] ;[18,19] ([19,20] name[20,21] =[21,22] name[22,23] .[23,24] name[24,25] )[25,26] ([26,27] )[27,28] }[28,29] function[29,37] name[38,39] ([39,40] )[40,41] {[41,42] var[42,45] name[46,47] ;[47,48] ([48,49] name[49,50] =[50,51] name[51,55] )[55,56] ([56,57] string[57,60|58,59]="1" )[60,61] }[61,62] function[62,70] name[71,72] ([72,73] )[73,74] {[74,75] var[75,78] name[79,80] ;[80,81] return[81,87] typeof[88,94] ([94,95] name[95,96] =[96,97] name[97,98] )[98,99] }[99,100] function[100,108] name[109,110] ([110,111] )[111,112] {[112,113] var[113,116] name[117,118] ;[118,119] name[119,120] ([120,121] name[121,122] =[122,123] name[123,124] ([124,125] )[125,126] )[126,127] }[127,128] if[128,130] ([130,131] name[131,132] )[132,133] do[133,135] if[136,138] ([138,139] name[139,140] )[140,141] name[141,142] ([142,143] )[143,144] ;[144,145] while[145,150] ([150,151] num[151,152] )[152,153] ;[153,154] else[154,158] name[159,160] ([160,161] )[161,162] ;[162,163] function[163,171] name[172,173] ([173,174] name[174,175] ,[175,176] name[176,177] )[177,178] {[178,179] var[179,182] name[183,184] =[184,185] name[185,186] &&[186,188] name[188,189] ([189,190] name[190,191] )[191,192] ;[192,193] if[193,195] ([195,196] !/~[196,197] name[197,198] )[198,199] return[199,205] ;[205,206] name[206,207] ([207,208] )[208,209] ;[209,210] name[210,211] ([211,212] )[212,213] }[213,214] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,29]
      body[0]: VariableDeclaration[13,19] kind="var"
        declarations: VariableDeclarator[17,18]
          id: Identifier[17,18] name="x"
      body[1]: ExpressionStatement[19,28]
        expression: CallExpression[19,28]
          callee: AssignmentExpression[20,25] operator="="
            left: Identifier[20,21] name="x"
            right: MemberExpression[22,25]
              object: Identifier[22,23] name="o"
              property: Identifier[24,25] name="m"
  body[1]: FunctionDeclaration[29,62]
    id: Identifier[38,39] name="g"
    body: BlockStatement[41,62]
      body[0]: VariableDeclaration[42,48] kind="var"
        declarations: VariableDeclarator[46,47]
          id: Identifier[46,47] name="x"
      body[1]: ExpressionStatement[48,61]
        expression: CallExpression[48,61]
          callee: AssignmentExpression[49,55] operator="="
            left: Identifier[49,50] name="x"
            right: Identifier[51,55] name="eval"
          arguments: Literal[57,60] value="1" raw="\"1\""
  body[2]: FunctionDeclaration[62,100]
    id: Identifier[71,72] name="h"
    body: BlockStatement[74,100]
      body[0]: VariableDeclaration[75,81] kind="var"
        declarations: VariableDeclarator[79,80]
          id: Identifier[79,80] name="x"
      body[1]: ReturnStatement[81,99]
        argument: UnaryExpression[88,99] prefix operator="typeof"
          argument: AssignmentExpression[95,98] operator="="
            left: Identifier[95,96] name="x"
            right: Identifier[97,98] name="y"
  body[3]: FunctionDeclaration[100,128]
    id: Identifier[109,110] name="k"
    body: BlockStatement[112,128]
      body[0]: VariableDeclaration[113,119] kind="var"
        declarations: VariableDeclarator[117,118]
          id: Identifier[117,118] name="x"
      body[1]: ExpressionStatement[119,127]
        expression: CallExpression[119,127]
          callee: Identifier[119,120] name="m"
          arguments: AssignmentExpression[121,126] operator="="
            left: Identifier[121,122] name="x"
            right: CallExpression[123,126]
              callee: Identifier[123,124] name="n"
  body[4]: IfStatement[128,163]
    test: Identifier[131,132] name="a"
    consequent: DoWhileStatement[133,154]
      body: IfStatement[136,145]
        test: Identifier[139,140] name="b"
        consequent: ExpressionStatement[141,145]
          expression: CallExpression[141,144]
            callee: Identifier[141,142] name="x"
      test: Literal[151,152] value=0 raw="0"
    alternate: ExpressionStatement[159,163]
      expression: CallExpression[159,162]
        callee: Identifier[159,160] name="y"
  body[5]: FunctionDeclaration[163,214]
    id: Identifier[172,173] name="p"
    params[0]: Identifier[174,175] name="e"
    params[1]: Identifier[176,177] name="b"
    body: BlockStatement[178,214]
      body[0]: VariableDeclaration[179,193] kind="var"
        declarations: VariableDeclarator[183,192]
          id: Identifier[183,184] name="h"
          init: LogicalExpression[185,192] operator="&&"
            left: Identifier[185,186] name="b"
            right: CallExpression[188,192]
              callee: Identifier[188,189] name="q"
              arguments: Identifier[190,191] name="e"
      body[1]: IfStatement[193,206]
        test: UnaryExpression[196,198] prefix operator="!"
          argument: Identifier[197,198] name="h"
        consequent: ReturnStatement[199,206]
      body[2]: ExpressionStatement[206,210]
        expression: CallExpression[206,209]
          callee: Identifier[206,207] name="r"
      body[3]: ExpressionStatement[210,213]
        expression: CallExpression[210,213]
          callee: Identifier[210,211] name="s"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x;
  (x = o.m)();
}
function g() {
  var x;
  (x = eval)("1");
}
function h() {
  var x;
  return typeof (x = y);
}
function k() {
  var x;
  m(x = n());
}
if (a) do {
  if (b) x();
} while (0); else y();
function p(e, b) {
  var h = b && q(e);
  if (!h) return;
  r();
  s();
}
```

## prints {"mode":"minify"}: code

```
function f(){var x;(x=o.m)()}function g(){var x;(x=eval)("1")}function h(){var x;return typeof(x=y)}function k(){var x;m(x=n())}if(a)do{if(b)x()}while(0);else y();function p(e,b){var h=b&&q(e);if(!h)return;r();s()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){(0,o.m)()}function g(){(0,eval)("1")}function h(){var n;return typeof(n=y)}function k(){m(n())}if(a)do{if(b)x()}while(0);else y();function p(n,f){if(f&&q(n))r(),s()}
```

## prints {"mode":"copy"}: code

```
function f(){var x;(x=o.m)()}function g(){var x;(x=eval)("1")}function h(){var x;return typeof(x=y)}function k(){var x;m(x=n())}if(a)do if(b)x();while(0);else y();function p(e,b){var h=b&&q(e);if(!h)return;r();s()}
```
