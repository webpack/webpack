## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,9] ([9,10] num[10,11] )[11,12] ;[12,13] name[13,14] ([14,15] name[15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="x"
      init: CallExpression[6,12]
        callee: Identifier[6,9] name="foo"
        arguments: Literal[10,11] value=1 raw="1"
  body[1]: ExpressionStatement[13,18]
    expression: CallExpression[13,17]
      callee: Identifier[13,14] name="h"
      arguments: Identifier[15,16] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = foo(1);
h(x);
```

## prints {"mode":"minify"}: code

```
var x=foo(1);h(x);
```

## prints {"mode":"minify","compress":{"pure_funcs":["foo"]},"mangle":false}: code

```
var x=foo(1);h(x);
```

## prints {"mode":"copy"}: code

```
var x=foo(1);h(x);
```
