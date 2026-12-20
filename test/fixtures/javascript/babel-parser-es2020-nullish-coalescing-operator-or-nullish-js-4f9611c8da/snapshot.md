## tokenizes: tokens

```
([0,1] name[1,2] ||[3,5] name[6,7] )[7,8] ??[9,11] name[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: LogicalExpression[0,13] operator="??"
      left: LogicalExpression[1,7] operator="||"
        left: Identifier[1,2] name="a"
        right: Identifier[6,7] name="b"
      right: Identifier[12,13] name="c"
```

## prints {"mode":"beautify"}: code

```
(a || b) ?? c;
```

## prints {"mode":"minify"}: code

```
(a||b)??c;
```

## prints {"mode":"copy"}: code

```
(a || b) ?? c;

```
