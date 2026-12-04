## tokenizes: tokens

```
name[0,6] ([6,7] name[7,11] )[11,12] ([12,13] name[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,15]
      callee: CallExpression[0,12]
        callee: Identifier[0,6] name="Object"
        arguments: Identifier[7,11] name="eval"
      arguments: Identifier[13,14] name="x"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
Object(eval)(x);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object(eval)(x);
```
