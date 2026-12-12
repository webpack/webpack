## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ||[20,22] name[22,23] ;[23,24] if[24,26] ([26,27] name[27,28] )[28,29] if[29,31] ([31,32] name[32,33] )[33,34] name[34,35] ([35,36] )[36,37] }[37,38] function[38,46] name[47,48] ([48,49] )[49,50] {[50,51] if[51,53] ([53,54] name[54,55] )[55,56] if[56,58] ([58,59] ([59,60] ([60,61] )[61,62] =>[62,64] name[64,65] ||[65,67] name[67,68] )[68,69] ([69,70] )[70,71] )[71,72] name[72,73] ([73,74] )[74,75] }[75,76] function[76,84] name[85,86] ([86,87] )[87,88] {[88,89] if[89,91] ([91,92] name[92,93] )[93,94] return[94,100] ;[100,101] if[101,103] ([103,104] ([104,105] ([105,106] )[106,107] =>[107,109] name[109,110] ||[110,112] name[112,113] )[113,114] ([114,115] )[115,116] )[116,117] name[117,118] ([118,119] )[119,120] }[120,121] function[121,129] name[130,131] ([131,132] )[132,133] {[133,134] while[134,139] ([139,140] ([140,141] ([141,142] )[142,143] =>[143,145] name[145,146] ||[146,148] name[148,149] )[149,150] ([150,151] )[151,152] )[152,153] {[153,154] if[154,156] ([156,157] name[157,158] )[158,159] break[159,164] ;[164,165] name[165,166] ([166,167] )[167,168] }[168,169] }[169,170] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body[0]: VariableDeclaration[13,24] kind="var"
        declarations: VariableDeclarator[17,23]
          id: Identifier[17,18] name="x"
          init: LogicalExpression[19,23] operator="||"
            left: Identifier[19,20] name="a"
            right: Identifier[22,23] name="b"
      body[1]: IfStatement[24,37]
        test: Identifier[27,28] name="x"
        consequent: IfStatement[29,37]
          test: Identifier[32,33] name="c"
          consequent: ExpressionStatement[34,37]
            expression: CallExpression[34,37]
              callee: Identifier[34,35] name="d"
  body[1]: FunctionDeclaration[38,76]
    id: Identifier[47,48] name="g"
    body: BlockStatement[50,76]
      body: IfStatement[51,75]
        test: Identifier[54,55] name="c"
        consequent: IfStatement[56,75]
          test: CallExpression[59,71]
            callee: ArrowFunctionExpression[60,68] expression
              body: LogicalExpression[64,68] operator="||"
                left: Identifier[64,65] name="a"
                right: Identifier[67,68] name="b"
          consequent: ExpressionStatement[72,75]
            expression: CallExpression[72,75]
              callee: Identifier[72,73] name="d"
  body[2]: FunctionDeclaration[76,121]
    id: Identifier[85,86] name="h"
    body: BlockStatement[88,121]
      body[0]: IfStatement[89,101]
        test: Identifier[92,93] name="y"
        consequent: ReturnStatement[94,101]
      body[1]: IfStatement[101,120]
        test: CallExpression[104,116]
          callee: ArrowFunctionExpression[105,113] expression
            body: LogicalExpression[109,113] operator="||"
              left: Identifier[109,110] name="a"
              right: Identifier[112,113] name="b"
        consequent: ExpressionStatement[117,120]
          expression: CallExpression[117,120]
            callee: Identifier[117,118] name="d"
  body[3]: FunctionDeclaration[121,170]
    id: Identifier[130,131] name="k"
    body: BlockStatement[133,170]
      body: WhileStatement[134,169]
        test: CallExpression[140,152]
          callee: ArrowFunctionExpression[141,149] expression
            body: LogicalExpression[145,149] operator="||"
              left: Identifier[145,146] name="a"
              right: Identifier[148,149] name="b"
        body: BlockStatement[153,169]
          body[0]: IfStatement[154,165]
            test: Identifier[157,158] name="x"
            consequent: BreakStatement[159,165]
          body[1]: ExpressionStatement[165,168]
            expression: CallExpression[165,168]
              callee: Identifier[165,166] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x = a || b;
  if (x) if (c) d();
}
function g() {
  if (c) if ((() => a || b)()) d();
}
function h() {
  if (y) return;
  if ((() => a || b)()) d();
}
function k() {
  while ((() => a || b)()) {
    if (x) break;
    g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){var x=a||b;if(x)if(c)d()}function g(){if(c)if((()=>a||b)())d()}function h(){if(y)return;if((()=>a||b)())d()}function k(){while((()=>a||b)()){if(x)break;g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){if(a||b)if(c)d()}function g(){if(c)if(a||b)d()}function h(){if(!y&&(a||b))d()}function k(){for(;(a||b)&&!x;)g()}
```

## prints {"mode":"copy"}: code

```
function f(){var x=a||b;if(x)if(c)d()}function g(){if(c)if((()=>a||b)())d()}function h(){if(y)return;if((()=>a||b)())d()}function k(){while((()=>a||b)()){if(x)break;g()}}
```
