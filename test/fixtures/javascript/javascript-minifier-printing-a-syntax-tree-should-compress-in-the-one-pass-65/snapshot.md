## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] comment[22,32|24,30|22,24]/* function[33,41] ([41,42] )[42,43] {[43,44] }[44,45] ;[45,46] name[47,48] ([48,49] name[49,50] )[50,51] }[52,53] function[54,62] name[63,64] ([64,65] )[65,66] {[66,67] function[68,76] name[77,78] ([78,79] )[79,80] {[80,81] }[81,82] name[83,84] ([84,85] name[85,86] )[86,87] }[88,89] function[90,98] name[99,100] ([100,101] )[101,102] {[102,103] var[104,107] name[108,109] =[110,111] function[112,120] ([120,121] )[121,122] {[122,123] }[123,124] ;[124,125] for[126,129] ([130,131] ;[131,132] ;[132,133] )[133,134] name[135,136] ([136,137] name[137,138] )[138,139] }[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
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
  body[1]: FunctionDeclaration[54,89]
    id: Identifier[63,64] name="i"
    body: BlockStatement[66,89]
      body[0]: FunctionDeclaration[68,82]
        id: Identifier[77,78] name="k"
        body: BlockStatement[80,82]
      body[1]: ExpressionStatement[83,87]
        expression: CallExpression[83,87]
          callee: Identifier[83,84] name="h"
          arguments: Identifier[85,86] name="k"
  body[2]: FunctionDeclaration[90,141]
    id: Identifier[99,100] name="j"
    body: BlockStatement[102,141]
      body[0]: VariableDeclaration[104,125] kind="var"
        declarations: VariableDeclarator[108,124]
          id: Identifier[108,109] name="n"
          init: FunctionExpression[112,124]
            body: BlockStatement[122,124]
      body[1]: ForStatement[126,139]
        body: ExpressionStatement[135,139]
          expression: CallExpression[135,139]
            callee: Identifier[135,136] name="h"
            arguments: Identifier[137,138] name="n"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var m = function () {};
  h(m);
}
function i() {
  function k() {}
  h(k);
}
function j() {
  var n = function () {};
  for (;;) h(n);
}
```

## prints {"mode":"minify"}: code

```
function f(){var m=function(){};h(m)}function i(){function k(){}h(k)}function j(){var n=function(){};for(;;)h(n)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){var n=/*! lic */function(){};h(n)}function i(){h(function(){})}function j(){for(var n=function(){};;)h(n)}
```

## prints {"mode":"copy"}: code

```
function f(){ var m = /*! lic */ function(){}; h(m) } function i(){ function k(){} h(k) } function j(){ var n = function(){}; for (;;) h(n) }
```
