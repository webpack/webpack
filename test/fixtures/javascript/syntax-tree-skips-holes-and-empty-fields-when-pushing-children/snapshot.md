## tokenizes: tokens

```
[[0,1] ,[1,2] name[3,4] ,[4,5] name[6,7] .[7,8] name[8,9] ][9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ArrayExpression[0,10]
      elements[0]: null
      elements[1]: Identifier[3,4] name="a"
      elements[2]: MemberExpression[6,9]
        object: Identifier[6,7] name="b"
        property: Identifier[8,9] name="c"
```

## prints {"mode":"beautify"}: code

```
[ , a, b.c ];
```

## prints {"mode":"minify"}: code

```
[,a,b.c];
```
