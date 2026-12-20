## tokenizes: tokens

```
name[0,1] ([1,2] name[2,11] )[11,12] ;[12,13] with[14,18] ([19,20] name[20,21] )[21,22] name[23,24] ([24,25] name[25,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="script"
  body[0]: ExpressionStatement[0,13]
    expression: CallExpression[0,12]
      callee: Identifier[0,1] name="f"
      arguments: Identifier[2,11] name="undefined"
  body[1]: WithStatement[14,35]
    object: Identifier[20,21] name="o"
    body: ExpressionStatement[23,35]
      expression: CallExpression[23,35]
        callee: Identifier[23,24] name="f"
        arguments: Identifier[25,34] name="undefined"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:14)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(undefined);with(o)f(undefined);
```
