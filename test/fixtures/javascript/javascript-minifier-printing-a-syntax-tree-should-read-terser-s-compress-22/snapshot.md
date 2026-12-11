## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] num[8,9] ;[9,10] name[10,13] ;[13,14] name[14,15] ([15,16] name[16,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,7] name="foo"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[10,14]
    expression: Identifier[10,13] name="foo"
  body[2]: ExpressionStatement[14,21]
    expression: CallExpression[14,20]
      callee: Identifier[14,15] name="g"
      arguments: Identifier[16,19] name="foo"
```

## prints {"mode":"beautify"}: code

```
var foo = 1;
foo;
g(foo);
```

## prints {"mode":"minify"}: code

```
var foo=1;foo;g(foo);
```

## prints {"mode":"minify","compress":{"toplevel":true,"top_retain":"foo"},"mangle":false}: code

```
var foo=1;g(foo);
```

## prints {"mode":"copy"}: code

```
var foo=1;foo;g(foo);
```
