## tokenizes: tokens

```
name[0,1] [[1,2] name[2,3] ][3,4] ([4,5] num[5,6] ,[6,7] regexp[8,12|9,10|11,12]=/x/g ,[12,13] ...[14,17] name[17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: CallExpression[0,19]
      callee: MemberExpression[0,4] computed
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
      arguments[0]: Literal[5,6] value=1 raw="1"
      arguments[1]: Literal[8,12] raw="/x/g"
      arguments[2]: SpreadElement[14,18]
        argument: Identifier[17,18] name="c"
```

## prints {"mode":"beautify"}: code

```
a[b](1, /x/g, ...c);
```

## prints {"mode":"minify"}: code

```
a[b](1,/x/g,...c);
```
