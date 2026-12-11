## tokenizes: tokens

```
new[0,3] name[4,10] ([10,11] regexp[11,14|12,13]=/a/ )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: NewExpression[0,15]
      callee: Identifier[4,10] name="RegExp"
      arguments: Literal[11,14] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
new RegExp(/a/);
```

## prints {"mode":"copy"}: code

```
new RegExp(/a/)
```
