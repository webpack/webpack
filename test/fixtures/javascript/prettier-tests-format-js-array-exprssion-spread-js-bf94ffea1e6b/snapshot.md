## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] ,[5,6] ...[7,10] name[10,11] ,[11,12] ][12,13] ;[13,14] [[15,16] ...[16,19] name[19,20] ,[20,21] ...[22,25] name[25,26] ][26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: ArrayExpression[0,13]
      elements[0]: SpreadElement[1,5]
        argument: Identifier[4,5] name="a"
      elements[1]: SpreadElement[7,11]
        argument: Identifier[10,11] name="b"
  body[1]: ExpressionStatement[15,28]
    expression: ArrayExpression[15,27]
      elements[0]: SpreadElement[16,20]
        argument: Identifier[19,20] name="a"
      elements[1]: SpreadElement[22,26]
        argument: Identifier[25,26] name="b"
```

## prints {"mode":"beautify"}: code

```
[...a, ...b];
[...a, ...b];
```

## prints {"mode":"minify"}: code

```
[...a,...b];[...a,...b];
```

## prints {"mode":"copy"}: code

```
[...a, ...b,];
[...a, ...b];

```
