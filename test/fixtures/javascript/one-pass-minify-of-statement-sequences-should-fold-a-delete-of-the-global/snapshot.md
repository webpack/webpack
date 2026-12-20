## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] delete[12,18] name[19,28] ,[28,29] delete[29,35] name[36,39] ,[39,40] delete[40,46] name[47,55] )[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="script"
  body: ExpressionStatement[0,56]
    expression: CallExpression[0,56]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: UnaryExpression[12,28] prefix operator="delete"
        argument: Identifier[19,28] name="undefined"
      arguments[1]: UnaryExpression[29,39] prefix operator="delete"
        argument: Identifier[36,39] name="NaN"
      arguments[2]: UnaryExpression[40,55] prefix operator="delete"
        argument: Identifier[47,55] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:12)
```

## prints {"mode":"minify","compress":{}}: code

```
console.log(!1,!1,!1);
```
