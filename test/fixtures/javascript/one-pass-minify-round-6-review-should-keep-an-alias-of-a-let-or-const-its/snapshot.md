## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ;[20,21] var[21,24] name[25,26] =[26,27] function[27,35] ([35,36] )[36,37] {[37,38] return[38,44] name[45,46] }[46,47] ;[47,48] const[48,53] name[54,55] =[55,56] num[56,57] ;[57,58] return[58,64] name[65,66] }[66,67] function[67,75] name[76,77] ([77,78] )[78,79] {[79,80] var[80,83] name[84,85] =[85,86] name[86,87] ;[87,88] const[88,93] name[94,95] =[95,96] num[96,97] ;[97,98] return[98,104] name[105,106] }[106,107] function[107,115] name[116,117] ([117,118] )[118,119] {[119,120] const[120,125] name[126,127] =[127,128] name[128,129] ([129,130] )[130,131] ;[131,132] var[132,135] name[136,137] =[137,138] name[138,139] ;[139,140] return[140,146] name[147,148] +/-[148,149] name[149,150] }[150,151] name[151,152] ([152,153] name[153,154] ,[154,155] name[155,156] ,[156,157] name[157,158] )[158,159] ;[159,160] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
  body[0]: FunctionDeclaration[0,67]
    id: Identifier[9,10] name="a"
    body: BlockStatement[12,67]
      body[0]: VariableDeclaration[13,21] kind="var"
        declarations: VariableDeclarator[17,20]
          id: Identifier[17,18] name="x"
          init: Identifier[19,20] name="y"
      body[1]: VariableDeclaration[21,48] kind="var"
        declarations: VariableDeclarator[25,47]
          id: Identifier[25,26] name="g"
          init: FunctionExpression[27,47]
            body: BlockStatement[37,47]
              body: ReturnStatement[38,46]
                argument: Identifier[45,46] name="x"
      body[2]: VariableDeclaration[48,58] kind="const"
        declarations: VariableDeclarator[54,57]
          id: Identifier[54,55] name="y"
          init: Literal[56,57] value=1 raw="1"
      body[3]: ReturnStatement[58,66]
        argument: Identifier[65,66] name="g"
  body[1]: FunctionDeclaration[67,107]
    id: Identifier[76,77] name="b"
    body: BlockStatement[79,107]
      body[0]: VariableDeclaration[80,88] kind="var"
        declarations: VariableDeclarator[84,87]
          id: Identifier[84,85] name="x"
          init: Identifier[86,87] name="y"
      body[1]: VariableDeclaration[88,98] kind="const"
        declarations: VariableDeclarator[94,97]
          id: Identifier[94,95] name="y"
          init: Literal[96,97] value=1 raw="1"
      body[2]: ReturnStatement[98,106]
        argument: Identifier[105,106] name="x"
  body[2]: FunctionDeclaration[107,151]
    id: Identifier[116,117] name="c"
    body: BlockStatement[119,151]
      body[0]: VariableDeclaration[120,132] kind="const"
        declarations: VariableDeclarator[126,131]
          id: Identifier[126,127] name="y"
          init: CallExpression[128,131]
            callee: Identifier[128,129] name="g"
      body[1]: VariableDeclaration[132,140] kind="var"
        declarations: VariableDeclarator[136,139]
          id: Identifier[136,137] name="x"
          init: Identifier[138,139] name="y"
      body[2]: ReturnStatement[140,150]
        argument: BinaryExpression[147,150] operator="+"
          left: Identifier[147,148] name="x"
          right: Identifier[149,150] name="x"
  body[3]: ExpressionStatement[151,160]
    expression: CallExpression[151,159]
      callee: Identifier[151,152] name="h"
      arguments[0]: Identifier[153,154] name="a"
      arguments[1]: Identifier[155,156] name="b"
      arguments[2]: Identifier[157,158] name="c"
```

## prints {"mode":"beautify"}: code

```
function a() {
  var x = y;
  var g = function () {
    return x;
  };
  const y = 1;
  return g;
}
function b() {
  var x = y;
  const y = 1;
  return x;
}
function c() {
  const y = g();
  var x = y;
  return x + x;
}
h(a, b, c);
```

## prints {"mode":"minify"}: code

```
function a(){var x=y;var g=function(){return x};const y=1;return g}function b(){var x=y;const y=1;return x}function c(){const y=g();var x=y;return x+x}h(a,b,c);
```

## prints {"mode":"copy"}: code

```
function a(){var x=y;var g=function(){return x};const y=1;return g}function b(){var x=y;const y=1;return x}function c(){const y=g();var x=y;return x+x}h(a,b,c);
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
function a(){var x=y;let y=1;return function(){return x}}function b(){var x=y;let y=1;return x}function c(){var x=g();return x+x}h(a,b,c);
```
