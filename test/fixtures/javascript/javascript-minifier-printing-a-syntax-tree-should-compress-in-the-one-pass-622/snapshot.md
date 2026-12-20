## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] name[13,16] ([16,17] ([17,18] )[18,19] =>[19,21] name[21,22] )[22,23] ;[23,24] return[24,30] num[31,32] ;[32,33] var[33,36] name[37,38] =[38,39] name[39,40] ([40,41] )[41,42] }[42,43] function[43,51] name[52,53] ([53,54] )[54,55] {[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] return[60,66] ;[66,67] var[67,70] name[71,72] =[72,73] name[73,74] ([74,75] )[75,76] ,[76,77] name[77,78] =[78,79] name[79,80] ([80,81] )[81,82] }[82,83] function[83,91] name[92,93] ([93,94] )[94,95] {[95,96] return[96,102] name[103,104] ;[104,105] var[105,108] name[109,110] =[110,111] num[111,112] ;[112,113] function[113,121] name[122,123] ([123,124] )[124,125] {[125,126] return[126,132] name[133,134] }[134,135] }[135,136] function[136,144] name[145,146] ([146,147] )[147,148] {[148,149] return[149,155] ;[155,156] var[156,159] [[160,161] name[161,162] ,[162,163] name[163,164] ][164,165] =[165,166] name[166,167] ([167,168] )[168,169] ;[169,170] name[170,173] ([173,174] ([174,175] )[175,176] =>[176,178] name[178,179] )[179,180] }[180,181] function[181,189] name[190,191] ([191,192] )[192,193] {[193,194] if[194,196] ([196,197] name[197,198] )[198,199] return[199,205] ;[205,206] do[206,208] {[208,209] }[209,210] while[210,215] ([215,216] name[216,217] )[217,218] }[218,219] end=219
```

## parses: tree

```
Program[0,219] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body[0]: ExpressionStatement[13,24]
        expression: CallExpression[13,23]
          callee: Identifier[13,16] name="use"
          arguments: ArrowFunctionExpression[17,22] expression
            body: Identifier[21,22] name="x"
      body[1]: ReturnStatement[24,33]
        argument: Literal[31,32] value=1 raw="1"
      body[2]: VariableDeclaration[33,42] kind="var"
        declarations: VariableDeclarator[37,42]
          id: Identifier[37,38] name="x"
          init: CallExpression[39,42]
            callee: Identifier[39,40] name="g"
  body[1]: FunctionDeclaration[43,83]
    id: Identifier[52,53] name="k"
    body: BlockStatement[55,83]
      body[0]: ExpressionStatement[56,60]
        expression: CallExpression[56,59]
          callee: Identifier[56,57] name="g"
      body[1]: ReturnStatement[60,67]
      body[2]: VariableDeclaration[67,82] kind="var"
        declarations[0]: VariableDeclarator[71,76]
          id: Identifier[71,72] name="x"
          init: CallExpression[73,76]
            callee: Identifier[73,74] name="h"
        declarations[1]: VariableDeclarator[77,82]
          id: Identifier[77,78] name="y"
          init: CallExpression[79,82]
            callee: Identifier[79,80] name="k"
  body[2]: FunctionDeclaration[83,136]
    id: Identifier[92,93] name="m"
    body: BlockStatement[95,136]
      body[0]: ReturnStatement[96,105]
        argument: Identifier[103,104] name="n"
      body[1]: VariableDeclaration[105,113] kind="var"
        declarations: VariableDeclarator[109,112]
          id: Identifier[109,110] name="x"
          init: Literal[111,112] value=5 raw="5"
      body[2]: FunctionDeclaration[113,135]
        id: Identifier[122,123] name="n"
        body: BlockStatement[125,135]
          body: ReturnStatement[126,134]
            argument: Identifier[133,134] name="x"
  body[3]: FunctionDeclaration[136,181]
    id: Identifier[145,146] name="p"
    body: BlockStatement[148,181]
      body[0]: ReturnStatement[149,156]
      body[1]: VariableDeclaration[156,170] kind="var"
        declarations: VariableDeclarator[160,169]
          id: ArrayPattern[160,165]
            elements[0]: Identifier[161,162] name="a"
            elements[1]: Identifier[163,164] name="b"
          init: CallExpression[166,169]
            callee: Identifier[166,167] name="g"
      body[2]: ExpressionStatement[170,180]
        expression: CallExpression[170,180]
          callee: Identifier[170,173] name="use"
          arguments: ArrowFunctionExpression[174,179] expression
            body: Identifier[178,179] name="a"
  body[4]: FunctionDeclaration[181,219]
    id: Identifier[190,191] name="q"
    body: BlockStatement[193,219]
      body[0]: IfStatement[194,206]
        test: Identifier[197,198] name="x"
        consequent: ReturnStatement[199,206]
      body[1]: DoWhileStatement[206,218]
        body: BlockStatement[208,210]
        test: Identifier[216,217] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  use(() => x);
  return 1;
  var x = g();
}
function k() {
  g();
  return;
  var x = h(), y = k();
}
function m() {
  return n;
  var x = 5;
  function n() {
    return x;
  }
}
function p() {
  return;
  var [a, b] = g();
  use(() => a);
}
function q() {
  if (x) return;
  do {} while (y);
}
```

## prints {"mode":"minify"}: code

```
function f(){use(()=>x);return 1;var x=g()}function k(){g();return;var x=h(),y=k()}function m(){return n;var x=5;function n(){return x}}function p(){return;var[a,b]=g();use(()=>a)}function q(){if(x)return;do{}while(y)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return use(()=>{}),1}function k(){g()}function m(){return function(){}}function p(){return;var[n,r]=g()}function q(){if(!x)do{}while(y)}
```

## prints {"mode":"copy"}: code

```
function f(){use(()=>x);return 1;var x=g()}function k(){g();return;var x=h(),y=k()}function m(){return n;var x=5;function n(){return x}}function p(){return;var [a,b]=g();use(()=>a)}function q(){if(x)return;do{}while(y)}
```
