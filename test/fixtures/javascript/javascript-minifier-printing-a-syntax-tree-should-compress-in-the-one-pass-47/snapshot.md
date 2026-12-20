## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] name[22,23] ([23,24] )[24,25] ;[25,26] var[27,30] name[31,32] =[33,34] name[35,36] }[37,38] function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] var[53,56] name[57,58] =[59,60] name[61,62] ([62,63] )[63,64] ;[64,65] var[66,69] name[70,71] =[72,73] name[74,75] ;[75,76] return[77,83] name[84,85] }[86,87] function[88,96] name[97,98] ([98,99] )[99,100] {[100,101] var[102,105] name[106,107] =[108,109] function[110,118] ([118,119] )[119,120] {[120,121] }[121,122] ;[122,123] var[124,127] name[128,129] =[130,131] name[132,133] }[134,135] function[136,144] name[145,146] ([146,147] )[147,148] {[148,149] const[150,155] name[156,157] =[158,159] num[160,161] ;[161,162] var[163,166] name[167,168] =[169,170] name[171,172] }[173,174] end=174
```

## parses: tree

```
Program[0,174] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,38]
      body[0]: VariableDeclaration[14,26] kind="var"
        declarations: VariableDeclarator[18,25]
          id: Identifier[18,19] name="a"
          init: CallExpression[22,25]
            callee: Identifier[22,23] name="g"
      body[1]: VariableDeclaration[27,36] kind="var"
        declarations: VariableDeclarator[31,36]
          id: Identifier[31,32] name="b"
          init: Identifier[35,36] name="a"
  body[1]: FunctionDeclaration[39,87]
    id: Identifier[48,49] name="h"
    body: BlockStatement[51,87]
      body[0]: VariableDeclaration[53,65] kind="var"
        declarations: VariableDeclarator[57,64]
          id: Identifier[57,58] name="a"
          init: CallExpression[61,64]
            callee: Identifier[61,62] name="g"
      body[1]: VariableDeclaration[66,76] kind="var"
        declarations: VariableDeclarator[70,75]
          id: Identifier[70,71] name="b"
          init: Identifier[74,75] name="a"
      body[2]: ReturnStatement[77,85]
        argument: Identifier[84,85] name="b"
  body[2]: FunctionDeclaration[88,135]
    id: Identifier[97,98] name="i"
    body: BlockStatement[100,135]
      body[0]: VariableDeclaration[102,123] kind="var"
        declarations: VariableDeclarator[106,122]
          id: Identifier[106,107] name="m"
          init: FunctionExpression[110,122]
            body: BlockStatement[120,122]
      body[1]: VariableDeclaration[124,133] kind="var"
        declarations: VariableDeclarator[128,133]
          id: Identifier[128,129] name="n"
          init: Identifier[132,133] name="m"
  body[3]: FunctionDeclaration[136,174]
    id: Identifier[145,146] name="j"
    body: BlockStatement[148,174]
      body[0]: VariableDeclaration[150,162] kind="const"
        declarations: VariableDeclarator[156,161]
          id: Identifier[156,157] name="k"
          init: Literal[160,161] value=1 raw="1"
      body[1]: VariableDeclaration[163,172] kind="var"
        declarations: VariableDeclarator[167,172]
          id: Identifier[167,168] name="p"
          init: Identifier[171,172] name="k"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var a = g();
  var b = a;
}
function h() {
  var a = g();
  var b = a;
  return b;
}
function i() {
  var m = function () {};
  var n = m;
}
function j() {
  const k = 1;
  var p = k;
}
```

## prints {"mode":"minify"}: code

```
function f(){var a=g();var b=a}function h(){var a=g();var b=a;return b}function i(){var m=function(){};var n=m}function j(){const k=1;var p=k}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g()}function h(){return g()}function i(){}function j(){}
```

## prints {"mode":"copy"}: code

```
function f(){ var a = g(); var b = a } function h(){ var a = g(); var b = a; return b } function i(){ var m = function(){}; var n = m } function j(){ const k = 1; var p = k }
```
