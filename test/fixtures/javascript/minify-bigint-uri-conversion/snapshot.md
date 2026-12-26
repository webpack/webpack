## tokenizes: tokens

```
name[0,9] ([9,10] num[10,13]=10n )[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: CallExpression[0,14]
      callee: Identifier[0,9] name="decodeURI"
      arguments: Literal[10,13] value=10n raw="10n"
```

## prints {"mode":"beautify"}: code

```
decodeURI(10n);
```

## prints {"mode":"minify","compress":{"global_defs":{"decodeURI":"replacement"}},"mangle":false,"ecma":2020}: code

```
`replacement`(10n);
```

## prints {"mode":"copy"}: code

```
decodeURI(10n)

```
