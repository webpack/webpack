## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] }[14,15] name[16,17] ;[17,18] export[19,25] function[26,34] name[35,36] ([36,37] )[37,38] {[39,40] }[40,41] var[42,45] name[46,47] =[48,49] num[50,51] ;[51,52] export[53,59] default[60,67] name[68,69] ;[69,70] var[71,74] [[75,76] name[76,77] ][77,78] =[79,80] name[81,82] ;[82,83] export[84,90] function[91,99] name[100,101] ([101,102] )[102,103] {[104,105] }[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: FunctionDeclaration[0,15]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,15]
  body[1]: ExpressionStatement[16,18]
    expression: Identifier[16,17] name="X"
  body[2]: ExportNamedDeclaration[19,41]
    declaration: FunctionDeclaration[26,41]
      id: Identifier[35,36] name="g"
      body: BlockStatement[39,41]
  body[3]: VariableDeclaration[42,52] kind="var"
    declarations: VariableDeclarator[46,51]
      id: Identifier[46,47] name="a"
      init: Literal[50,51] value=1 raw="1"
  body[4]: ExportDefaultDeclaration[53,70]
    declaration: Identifier[68,69] name="b"
  body[5]: VariableDeclaration[71,83] kind="var"
    declarations: VariableDeclarator[75,82]
      id: ArrayPattern[75,78]
        elements: Identifier[76,77] name="x"
      init: Identifier[81,82] name="y"
  body[6]: ExportNamedDeclaration[84,106]
    declaration: FunctionDeclaration[91,106]
      id: Identifier[100,101] name="h"
      body: BlockStatement[104,106]
```

## prints {"mode":"beautify"}: code

```
function f() {}
X;
export function g() {}
var a = 1;
export default b;
var [x] = y;
export function h() {}
```

## prints {"mode":"minify"}: code

```
function f(){}X;export function g(){}var a=1;export default b;var[x]=y;export function h(){}
```

## prints {"mode":"copy"}: code

```
function f() {}
X;
export function g() {}
var a = 1;
export default b;
var [x] = y;
export function h() {}

```
