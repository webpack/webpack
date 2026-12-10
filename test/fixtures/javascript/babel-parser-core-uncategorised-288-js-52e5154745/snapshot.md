## tokenizes: tokens

```
([0,1] function[1,9] name[10,14] ([14,15] name[15,16] ,[16,17] name[18,19] )[19,20] {[21,22] }[23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: ExpressionStatement[0,25]
    expression: FunctionExpression[1,24]
      id: Identifier[10,14] name="test"
      params[0]: Identifier[15,16] name="t"
      params[1]: Identifier[18,19] name="t"
      body: BlockStatement[21,24]
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (1:18)
```
