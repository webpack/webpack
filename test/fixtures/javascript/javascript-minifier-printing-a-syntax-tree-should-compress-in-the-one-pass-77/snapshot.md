## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] function[10,18] name[19,20] ([20,21] )[21,22] {[22,23] name[23,24] ;[24,25] return[25,31] name[32,33] ([33,34] )[34,35] }[35,36] name[36,37] =[37,38] name[38,39] ([39,40] )[40,41] ;[41,42] var[42,45] name[46,47] =[47,48] name[48,49] ([49,50] )[50,51] ;[51,52] function[52,60] name[61,62] ([62,63] )[63,64] {[64,65] name[65,66] ;[66,67] return[67,73] function[74,82] ([82,83] )[83,84] {[84,85] }[85,86] }[86,87] name[87,88] ([88,89] )[89,90] ([90,91] )[91,92] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: CallExpression[6,9]
        callee: Identifier[6,7] name="f"
  body[1]: FunctionDeclaration[10,36]
    id: Identifier[19,20] name="k"
    body: BlockStatement[22,36]
      body[0]: ExpressionStatement[23,25]
        expression: Identifier[23,24] name="a"
      body[1]: ReturnStatement[25,35]
        argument: CallExpression[32,35]
          callee: Identifier[32,33] name="g"
  body[2]: ExpressionStatement[36,42]
    expression: AssignmentExpression[36,41] operator="="
      left: Identifier[36,37] name="x"
      right: CallExpression[38,41]
        callee: Identifier[38,39] name="k"
  body[3]: VariableDeclaration[42,52] kind="var"
    declarations: VariableDeclarator[46,51]
      id: Identifier[46,47] name="b"
      init: CallExpression[48,51]
        callee: Identifier[48,49] name="f"
  body[4]: FunctionDeclaration[52,87]
    id: Identifier[61,62] name="m"
    body: BlockStatement[64,87]
      body[0]: ExpressionStatement[65,67]
        expression: Identifier[65,66] name="b"
      body[1]: ReturnStatement[67,86]
        argument: FunctionExpression[74,86]
          body: BlockStatement[84,86]
  body[5]: ExpressionStatement[87,92]
    expression: CallExpression[87,92]
      callee: CallExpression[87,90]
        callee: Identifier[87,88] name="m"
```

## prints {"mode":"beautify"}: code

```
var a = f();
function k() {
  a;
  return g();
}
x = k();
var b = f();
function m() {
  b;
  return function () {};
}
m()();
```

## prints {"mode":"minify"}: code

```
var a=f();function k(){a;return g()}x=k();var b=f();function m(){b;return function(){}}m()();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
f(),x=g(),f();(function(){})();
```

## prints {"mode":"copy"}: code

```
var a=f();function k(){a;return g()}x=k();var b=f();function m(){b;return function(){}}m()()
```
