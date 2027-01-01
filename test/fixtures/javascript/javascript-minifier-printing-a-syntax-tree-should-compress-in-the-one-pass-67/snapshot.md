## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] comment[22,32|24,30|22,24]/* function[33,41] ([41,42] )[42,43] {[43,44] }[44,45] ;[45,46] name[47,48] ([48,49] name[49,50] )[50,51] }[52,53] function[54,62] name[63,64] ([64,65] )[65,66] {[66,67] comment[68,78|70,76|68,70]/* var[79,82] name[83,84] =[85,86] num[87,88] ;[88,89] name[90,91] ([91,92] name[92,93] )[93,94] }[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body[0]: VariableDeclaration[14,46] kind="var"
        declarations: VariableDeclarator[18,45]
          id: Identifier[18,19] name="m"
          init: FunctionExpression[33,45]
            body: BlockStatement[43,45]
      body[1]: ExpressionStatement[47,51]
        expression: CallExpression[47,51]
          callee: Identifier[47,48] name="h"
          arguments: Identifier[49,50] name="m"
  body[1]: FunctionDeclaration[54,96]
    id: Identifier[63,64] name="i"
    body: BlockStatement[66,96]
      body[0]: VariableDeclaration[79,89] kind="var"
        declarations: VariableDeclarator[83,88]
          id: Identifier[83,84] name="n"
          init: Literal[87,88] value=1 raw="1"
      body[1]: ExpressionStatement[90,94]
        expression: CallExpression[90,94]
          callee: Identifier[90,91] name="g"
          arguments: Identifier[92,93] name="n"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var m = function () {};
  h(m);
}
function i() {
  var n = 1;
  g(n);
}
```

## prints {"mode":"minify"}: code

```
function f(){var m=function(){};h(m)}function i(){var n=1;g(n)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":{"regexp":"keep"}}}: code

```
function f(){var n=/* keep */function(){};h(n)}/* keep */function i(){g(1)}
```

## prints {"mode":"copy"}: code

```
function f(){ var m = /* keep */ function(){}; h(m) } function i(){ /* keep */ var n = 1; g(n) }
```
