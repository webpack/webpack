## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[14,17] name[18,19] =[20,21] function[22,30] ([30,31] )[31,32] {[32,33] }[33,34] comment[35,45|37,43|35,37]/* ;[45,46] name[47,48] ([48,49] name[49,50] )[50,51] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body[0]: VariableDeclaration[14,46] kind="var"
        declarations: VariableDeclarator[18,34]
          id: Identifier[18,19] name="m"
          init: FunctionExpression[22,34]
            body: BlockStatement[32,34]
      body[1]: ExpressionStatement[47,51]
        expression: CallExpression[47,51]
          callee: Identifier[47,48] name="h"
          arguments: Identifier[49,50] name="m"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var m = function () {};
  h(m);
}
```

## prints {"mode":"minify"}: code

```
function f(){var m=function(){};h(m)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":{"regexp":"keep"}}}: code

```
function f(){var n=function(){}/* keep */;h(n)}
```

## prints {"mode":"copy"}: code

```
function f(){ var m = function(){} /* keep */; h(m) }
```
