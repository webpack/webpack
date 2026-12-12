## tokenizes: tokens

```
[[0,1] ,[1,2] ][2,3] ;[3,4] [[5,6] ,[6,7] ,[7,8] ][8,9] ;[9,10] [[11,12] ,[12,13] ,[13,14] num[14,15] ,[15,16] ][16,17] ;[17,18] [[19,20] ,[20,21] ,[21,22] num[22,23] ,[23,24] num[24,25] ][25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: ArrayExpression[0,3]
      elements: null
  body[1]: ExpressionStatement[5,10]
    expression: ArrayExpression[5,9]
      elements[0]: null
      elements[1]: null
  body[2]: ExpressionStatement[11,18]
    expression: ArrayExpression[11,17]
      elements[0]: null
      elements[1]: null
      elements[2]: Literal[14,15] value=1 raw="1"
  body[3]: ExpressionStatement[19,27]
    expression: ArrayExpression[19,26]
      elements[0]: null
      elements[1]: null
      elements[2]: Literal[22,23] value=1 raw="1"
      elements[3]: Literal[24,25] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
[,];
[, ,];
[, , 1];
[, , 1, 1];
```

## prints {"mode":"minify"}: code

```
[,];[,,];[,,1];[,,1,1];
```

## prints {"mode":"copy"}: code

```
[,];
[,,];
[,,1,];
[,,1,1];

```
