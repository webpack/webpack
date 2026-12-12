## tokenizes: tokens

```
name[0,9] ([9,10] num[10,13]=10n )[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,9] name="decodeURI"
      arguments: Literal[10,13] value=10n raw="10n"
```

## prints {"mode":"beautify"}: code

```
decodeURI(10n);
```

## prints {"mode":"copy"}: code

```
decodeURI(10n);

```
