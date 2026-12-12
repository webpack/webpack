## tokenizes: tokens

```
var[0,3] name[4,10] ;[10,11] name[11,17] ([17,18] name[18,19] )[19,20] ([20,21] num[21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,10] name="Object"
  body[1]: ExpressionStatement[11,23]
    expression: CallExpression[11,23]
      callee: CallExpression[11,20]
        callee: Identifier[11,17] name="Object"
        arguments: Identifier[18,19] name="f"
      arguments: Literal[21,22] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var Object;
Object(f)(1);
```

## prints {"mode":"minify"}: code

```
var Object;Object(f)(1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var Object;Object(f)(1);
```

## prints {"mode":"copy"}: code

```
var Object;Object(f)(1)
```
