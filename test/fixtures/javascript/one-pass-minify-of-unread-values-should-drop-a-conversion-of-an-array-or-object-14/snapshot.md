## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] ...[9,12] {[12,13] }[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,15]
      callee: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="sin"
      arguments: SpreadElement[9,14]
        argument: ObjectExpression[12,14]
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
Math.sin(...{});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Math.sin(...{});
```
