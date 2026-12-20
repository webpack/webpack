## tokenizes: tokens

```
name[0,1] ??[2,4] ([5,6] name[6,7] ||[8,10] name[11,12] )[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: LogicalExpression[0,13] operator="??"
      left: Identifier[0,1] name="a"
      right: LogicalExpression[6,12] operator="||"
        left: Identifier[6,7] name="b"
        right: Identifier[11,12] name="c"
```

## prints {"mode":"beautify"}: code

```
a ?? (b || c);
```

## prints {"mode":"minify"}: code

```
a??(b||c);
```

## prints {"mode":"copy"}: code

```
a ?? (b || c);

```
