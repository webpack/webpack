## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: SequenceExpression[1,5]
      expressions[0]: Identifier[1,2] name="a"
      expressions[1]: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
a, b;
```

## prints {"mode":"minify"}: code

```
a,b;
```

## prints {"mode":"copy"}: code

```
(a, b);
```
