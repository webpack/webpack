## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] ...[9,12] num[12,13] )[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: CallExpression[0,14]
      callee: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="sin"
      arguments: SpreadElement[9,13]
        argument: Literal[12,13] value=1 raw="1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
Math.sin(...1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Math.sin(...1);
```
