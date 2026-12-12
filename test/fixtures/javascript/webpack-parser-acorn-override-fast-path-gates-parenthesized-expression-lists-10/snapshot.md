## tokenizes: tokens

```
([0,1] name[1,6] )[6,7] ([8,9] name[9,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[1,6] name="value"
      arguments: Identifier[9,13] name="next"
```

## prints {"mode":"beautify"}: code

```
value(next);
```

## prints {"mode":"copy"}: code

```
(value)
(next);
```
