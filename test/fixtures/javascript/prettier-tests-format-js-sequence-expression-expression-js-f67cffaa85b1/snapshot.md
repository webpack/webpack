## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[4,5] )[5,6] ;[6,7] name[9,10] ,[10,11] name[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: SequenceExpression[1,5]
      expressions[0]: Identifier[1,2] name="a"
      expressions[1]: Identifier[4,5] name="b"
  body[1]: ExpressionStatement[9,13]
    expression: SequenceExpression[9,13]
      expressions[0]: Identifier[9,10] name="a"
      expressions[1]: Identifier[12,13] name="b"
```

## prints {"mode":"beautify"}: code

```
a, b;

a, b;
```

## prints {"mode":"minify"}: code

```
a,b;a,b;
```

## prints {"mode":"copy"}: code

```
(a, b);

a, b

```
