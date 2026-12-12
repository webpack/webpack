## tokenizes: tokens

```
do[0,2] {[2,3] name[3,4] ([4,5] )[5,6] }[6,7] while[7,12] ([12,13] !/~[13,14] num[14,15] )[15,16] ;[16,17] do[17,19] {[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] name[24,25] ([25,26] )[26,27] }[27,28] while[28,33] ([33,34] num[34,35] )[35,36] ;[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] do[41,43] {[43,44] if[44,46] ([46,47] name[47,48] )[48,49] break[49,54] ;[54,55] name[55,56] ([56,57] )[57,58] }[58,59] while[59,64] ([64,65] num[65,66] )[66,67] ;[67,68] do[68,70] {[70,71] name[71,74] name[75,76] =[76,77] name[77,78] ([78,79] )[79,80] ;[80,81] name[81,82] ([82,83] name[83,84] ,[84,85] name[85,86] )[86,87] }[87,88] while[88,93] ([93,94] num[94,95] )[95,96] ;[96,97] name[97,98] :[98,99] do[99,101] {[101,102] name[102,103] ([103,104] )[104,105] }[105,106] while[106,111] ([111,112] num[112,113] )[113,114] ;[114,115] if[115,117] ([117,118] name[118,119] )[119,120] do[120,122] {[122,123] name[123,124] ([124,125] )[125,126] ;[126,127] name[127,128] ([128,129] )[129,130] }[130,131] while[131,136] ([136,137] num[137,138] )[138,139] ;[139,140] else[140,144] name[145,146] ([146,147] )[147,148] ;[148,149] do[149,151] ;[151,152] while[152,157] ([157,158] num[158,159] )[159,160] ;[160,161] do[161,163] {[163,164] switch[164,170] ([170,171] name[171,172] )[172,173] {[173,174] case[174,178] num[179,180] :[180,181] name[181,182] ([182,183] )[183,184] }[184,185] }[185,186] while[186,191] ([191,192] num[192,193] )[193,194] ;[194,195] do[195,197] {[197,198] ([198,199] function[199,207] ([207,208] )[208,209] {[209,210] for[210,213] ([213,214] name[214,215] in[216,218] name[219,220] )[220,221] break[221,226] }[226,227] )[227,228] ([228,229] )[229,230] }[230,231] while[231,236] ([236,237] num[237,238] )[238,239] end=239
```

## parses: tree

```
Program[0,239] sourceType="module"
  body[0]: DoWhileStatement[0,17]
    body: BlockStatement[2,7]
      body: ExpressionStatement[3,6]
        expression: CallExpression[3,6]
          callee: Identifier[3,4] name="c"
    test: UnaryExpression[13,15] prefix operator="!"
      argument: Literal[14,15] value=0 raw="0"
  body[1]: DoWhileStatement[17,37]
    body: BlockStatement[19,28]
      body[0]: ExpressionStatement[20,24]
        expression: CallExpression[20,23]
          callee: Identifier[20,21] name="d"
      body[1]: ExpressionStatement[24,27]
        expression: CallExpression[24,27]
          callee: Identifier[24,25] name="e"
    test: Literal[34,35] value=0 raw="0"
  body[2]: ExpressionStatement[37,41]
    expression: CallExpression[37,40]
      callee: Identifier[37,38] name="f"
  body[3]: DoWhileStatement[41,68]
    body: BlockStatement[43,59]
      body[0]: IfStatement[44,55]
        test: Identifier[47,48] name="x"
        consequent: BreakStatement[49,55]
      body[1]: ExpressionStatement[55,58]
        expression: CallExpression[55,58]
          callee: Identifier[55,56] name="d"
    test: Literal[65,66] value=0 raw="0"
  body[4]: DoWhileStatement[68,97]
    body: BlockStatement[70,88]
      body[0]: VariableDeclaration[71,81] kind="let"
        declarations: VariableDeclarator[75,80]
          id: Identifier[75,76] name="q"
          init: CallExpression[77,80]
            callee: Identifier[77,78] name="g"
      body[1]: ExpressionStatement[81,87]
        expression: CallExpression[81,87]
          callee: Identifier[81,82] name="h"
          arguments[0]: Identifier[83,84] name="q"
          arguments[1]: Identifier[85,86] name="q"
    test: Literal[94,95] value=0 raw="0"
  body[5]: LabeledStatement[97,115]
    label: Identifier[97,98] name="l"
    body: DoWhileStatement[99,115]
      body: BlockStatement[101,106]
        body: ExpressionStatement[102,105]
          expression: CallExpression[102,105]
            callee: Identifier[102,103] name="d"
      test: Literal[112,113] value=0 raw="0"
  body[6]: IfStatement[115,149]
    test: Identifier[118,119] name="a"
    consequent: DoWhileStatement[120,140]
      body: BlockStatement[122,131]
        body[0]: ExpressionStatement[123,127]
          expression: CallExpression[123,126]
            callee: Identifier[123,124] name="d"
        body[1]: ExpressionStatement[127,130]
          expression: CallExpression[127,130]
            callee: Identifier[127,128] name="e"
      test: Literal[137,138] value=0 raw="0"
    alternate: ExpressionStatement[145,149]
      expression: CallExpression[145,148]
        callee: Identifier[145,146] name="f"
  body[7]: DoWhileStatement[149,161]
    body: EmptyStatement[151,152]
    test: Literal[158,159] value=0 raw="0"
  body[8]: DoWhileStatement[161,195]
    body: BlockStatement[163,186]
      body: SwitchStatement[164,185]
        discriminant: Identifier[171,172] name="a"
        cases: SwitchCase[174,184]
          test: Literal[179,180] value=1 raw="1"
          consequent: ExpressionStatement[181,184]
            expression: CallExpression[181,184]
              callee: Identifier[181,182] name="b"
    test: Literal[192,193] value=0 raw="0"
  body[9]: DoWhileStatement[195,239]
    body: BlockStatement[197,231]
      body: ExpressionStatement[198,230]
        expression: CallExpression[198,230]
          callee: FunctionExpression[199,227]
            body: BlockStatement[209,227]
              body: ForInStatement[210,226]
                left: Identifier[214,215] name="k"
                right: Identifier[219,220] name="o"
                body: BreakStatement[221,226]
    test: Literal[237,238] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
do {
  c();
} while (!0);
do {
  d();
  e();
} while (0);
f();
do {
  if (x) break;
  d();
} while (0);
do {
  let q = g();
  h(q, q);
} while (0);
l: do {
  d();
} while (0);
if (a) do {
  d();
  e();
} while (0); else f();
do {} while (0);
do {
  switch (a) {
    case 1:
    b();
  }
} while (0);
do {
  (
    function() {
      for (k in o) break;
    }
  )();
} while (0);
```

## prints {"mode":"minify"}: code

```
do{c()}while(!0);do{d();e()}while(0);f();do{if(x)break;d()}while(0);do{let q=g();h(q,q)}while(0);l:do{d()}while(0);if(a)do{d();e()}while(0);else f();do{}while(0);do{switch(a){case 1:b()}}while(0);do{(function(){for(k in o)break})()}while(0);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;;)c();d(),e(),f();do{if(x)break;d()}while(0);{let e=g();h(e,e)}d();if(a){d(),e()}else f();if(a===1)b();for(k in o)break;
```

## prints {"mode":"copy"}: code

```
do{c()}while(!0);do{d();e()}while(0);f();do{if(x)break;d()}while(0);do{let q=g();h(q,q)}while(0);l:do{d()}while(0);if(a)do{d();e()}while(0);else f();do;while(0);do{switch(a){case 1:b()}}while(0);do{(function(){for(k in o)break})()}while(0)
```
