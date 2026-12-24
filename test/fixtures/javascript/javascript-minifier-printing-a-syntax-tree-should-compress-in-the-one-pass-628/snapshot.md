## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,22] ([22,23] )[23,24] ;[24,25] name[25,28] ([28,29] name[29,30] )[30,31] ;[31,32] var[32,35] name[36,37] ;[37,38] for[38,41] ([41,42] name[42,43] in[44,46] name[47,48] )[48,49] name[49,52] ([52,53] name[53,54] )[54,55] }[55,56] function[56,64] name[65,66] ([66,67] )[67,68] {[68,69] var[69,72] name[73,74] =[74,75] name[75,78] ([78,79] )[79,80] ;[80,81] name[81,84] ([84,85] name[85,86] )[86,87] ;[87,88] var[88,91] name[92,93] =[93,94] num[94,95] ;[95,96] for[96,99] ([99,100] ;[100,101] name[101,102] </>/<=/>=[102,103] num[103,104] ;[104,105] name[105,106] ++/--[106,108] )[108,109] name[109,112] ([112,113] name[113,114] )[114,115] }[115,116] function[116,124] name[125,126] ([126,127] )[127,128] {[128,129] var[129,132] name[133,134] =[134,135] name[135,138] ([138,139] )[139,140] ;[140,141] name[141,144] ([144,145] name[145,146] )[146,147] ;[147,148] name[148,151] ([151,152] )[152,153] ;[153,154] for[154,157] ([157,158] ;[158,159] ;[159,160] )[160,161] name[161,164] ([164,165] )[165,166] }[166,167] function[167,175] name[176,177] ([177,178] )[178,179] {[179,180] var[180,183] [[184,185] name[185,186] ][186,187] =[187,188] name[188,191] ([191,192] )[192,193] ;[193,194] for[194,197] ([197,198] ;[198,199] ;[199,200] name[200,201] ++/--[201,203] )[203,204] name[204,207] ([207,208] name[208,209] )[209,210] }[210,211] end=211
```

## parses: tree

```
Program[0,211] sourceType="module"
  body[0]: FunctionDeclaration[0,56]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,56]
      body[0]: VariableDeclaration[13,25] kind="var"
        declarations: VariableDeclarator[17,24]
          id: Identifier[17,18] name="b"
          init: CallExpression[19,24]
            callee: Identifier[19,22] name="use"
      body[1]: ExpressionStatement[25,32]
        expression: CallExpression[25,31]
          callee: Identifier[25,28] name="use"
          arguments: Identifier[29,30] name="b"
      body[2]: VariableDeclaration[32,38] kind="var"
        declarations: VariableDeclarator[36,37]
          id: Identifier[36,37] name="a"
      body[3]: ForInStatement[38,55]
        left: Identifier[42,43] name="a"
        right: Identifier[47,48] name="c"
        body: ExpressionStatement[49,55]
          expression: CallExpression[49,55]
            callee: Identifier[49,52] name="use"
            arguments: Identifier[53,54] name="a"
  body[1]: FunctionDeclaration[56,116]
    id: Identifier[65,66] name="g"
    body: BlockStatement[68,116]
      body[0]: VariableDeclaration[69,81] kind="var"
        declarations: VariableDeclarator[73,80]
          id: Identifier[73,74] name="b"
          init: CallExpression[75,80]
            callee: Identifier[75,78] name="use"
      body[1]: ExpressionStatement[81,88]
        expression: CallExpression[81,87]
          callee: Identifier[81,84] name="use"
          arguments: Identifier[85,86] name="b"
      body[2]: VariableDeclaration[88,96] kind="var"
        declarations: VariableDeclarator[92,95]
          id: Identifier[92,93] name="a"
          init: Literal[94,95] value=0 raw="0"
      body[3]: ForStatement[96,115]
        test: BinaryExpression[101,104] operator="<"
          left: Identifier[101,102] name="a"
          right: Literal[103,104] value=9 raw="9"
        update: UpdateExpression[105,108] operator="++"
          argument: Identifier[105,106] name="a"
        body: ExpressionStatement[109,115]
          expression: CallExpression[109,115]
            callee: Identifier[109,112] name="use"
            arguments: Identifier[113,114] name="a"
  body[2]: FunctionDeclaration[116,167]
    id: Identifier[125,126] name="h"
    body: BlockStatement[128,167]
      body[0]: VariableDeclaration[129,141] kind="var"
        declarations: VariableDeclarator[133,140]
          id: Identifier[133,134] name="b"
          init: CallExpression[135,140]
            callee: Identifier[135,138] name="use"
      body[1]: ExpressionStatement[141,148]
        expression: CallExpression[141,147]
          callee: Identifier[141,144] name="use"
          arguments: Identifier[145,146] name="b"
      body[2]: ExpressionStatement[148,154]
        expression: CallExpression[148,153]
          callee: Identifier[148,151] name="use"
      body[3]: ForStatement[154,166]
        body: ExpressionStatement[161,166]
          expression: CallExpression[161,166]
            callee: Identifier[161,164] name="use"
  body[3]: FunctionDeclaration[167,211]
    id: Identifier[176,177] name="k"
    body: BlockStatement[179,211]
      body[0]: VariableDeclaration[180,194] kind="var"
        declarations: VariableDeclarator[184,193]
          id: ArrayPattern[184,187]
            elements: Identifier[185,186] name="a"
          init: CallExpression[188,193]
            callee: Identifier[188,191] name="use"
      body[1]: ForStatement[194,210]
        update: UpdateExpression[200,203] operator="++"
          argument: Identifier[200,201] name="a"
        body: ExpressionStatement[204,210]
          expression: CallExpression[204,210]
            callee: Identifier[204,207] name="use"
            arguments: Identifier[208,209] name="a"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var b = use();
  use(b);
  var a;
  for (a in c) use(a);
}
function g() {
  var b = use();
  use(b);
  var a = 0;
  for (;a < 9; a++) use(a);
}
function h() {
  var b = use();
  use(b);
  use();
  for (;;) use();
}
function k() {
  var [a] = use();
  for (;;a++) use(a);
}
```

## prints {"mode":"minify"}: code

```
function f(){var b=use();use(b);var a;for(a in c)use(a)}function g(){var b=use();use(b);var a=0;for(;a<9;a++)use(a)}function h(){var b=use();use(b);use();for(;;)use()}function k(){var[a]=use();for(;;a++)use(a)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var a=use(),u;use(a);for(u in c)use(u)}function g(){var a=use();use(a);for(var u=0;u<9;u++)use(u)}function h(){var a=use();for(use(a),use();;)use()}function k(){for(var [a]=use();;a++)use(a)}
```

## prints {"mode":"copy"}: code

```
function f(){var b=use();use(b);var a;for(a in c)use(a)}function g(){var b=use();use(b);var a=0;for(;a<9;a++)use(a)}function h(){var b=use();use(b);use();for(;;)use()}function k(){var [a]=use();for(;;a++)use(a)}
```
