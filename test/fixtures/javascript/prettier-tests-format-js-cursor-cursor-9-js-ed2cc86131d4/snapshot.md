## tokenizes: tokens

```
name[5,24] ([28,29] num[29,30] ,[32,33] num[33,34] ,[34,35] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[5,39]
    expression: CallExpression[5,39]
      callee: Identifier[5,24] name="thisWillBeFormatted"
      arguments[0]: Literal[29,30] value=2 raw="2"
      arguments[1]: Literal[33,34] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
thisWillBeFormatted(2, 3);
```

## prints {"mode":"minify"}: code

```
thisWillBeFormatted(2,3);
```

## prints {"mode":"copy"}: code

```
     thisWillBeFormatted    (2  ,3,   )
```
