## tokenizes: tokens

```
[[0,1] ][1,2] ;[2,3] [[4,5] ,[5,6] ][6,7] ;[7,8] [[9,10] num[10,11] ][11,12] ;[12,13] [[14,15] num[15,16] ,[16,17] ][17,18] ;[18,19] [[20,21] ,[21,22] num[22,23] ][23,24] ;[24,25] [[26,27] num[27,28] ,[28,29] num[29,30] ][30,31] ;[31,32] [[33,34] ,[34,35] num[35,36] ,[36,37] num[37,38] ][38,39] ;[39,40] [[41,42] num[42,43] ,[43,44] ,[44,45] num[45,46] ][46,47] ;[47,48] [[49,50] num[50,51] ,[51,52] num[52,53] ,[53,54] ][54,55] ;[55,56] [[57,58] num[58,59] ,[59,60] num[60,61] ,[61,62] ,[62,63] ][63,64] ;[64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: ArrayExpression[0,2]
  body[1]: ExpressionStatement[4,8]
    expression: ArrayExpression[4,7]
      elements: null
  body[2]: ExpressionStatement[9,13]
    expression: ArrayExpression[9,12]
      elements: Literal[10,11] value=1 raw="1"
  body[3]: ExpressionStatement[14,19]
    expression: ArrayExpression[14,18]
      elements: Literal[15,16] value=1 raw="1"
  body[4]: ExpressionStatement[20,25]
    expression: ArrayExpression[20,24]
      elements[0]: null
      elements[1]: Literal[22,23] value=1 raw="1"
  body[5]: ExpressionStatement[26,32]
    expression: ArrayExpression[26,31]
      elements[0]: Literal[27,28] value=1 raw="1"
      elements[1]: Literal[29,30] value=2 raw="2"
  body[6]: ExpressionStatement[33,40]
    expression: ArrayExpression[33,39]
      elements[0]: null
      elements[1]: Literal[35,36] value=1 raw="1"
      elements[2]: Literal[37,38] value=2 raw="2"
  body[7]: ExpressionStatement[41,48]
    expression: ArrayExpression[41,47]
      elements[0]: Literal[42,43] value=1 raw="1"
      elements[1]: null
      elements[2]: Literal[45,46] value=2 raw="2"
  body[8]: ExpressionStatement[49,56]
    expression: ArrayExpression[49,55]
      elements[0]: Literal[50,51] value=1 raw="1"
      elements[1]: Literal[52,53] value=2 raw="2"
  body[9]: ExpressionStatement[57,65]
    expression: ArrayExpression[57,64]
      elements[0]: Literal[58,59] value=1 raw="1"
      elements[1]: Literal[60,61] value=2 raw="2"
      elements[2]: null
```

## prints {"mode":"beautify"}: code

```
[];
[,];
[1];
[1];
[, 1];
[1, 2];
[, 1, 2];
[1, , 2];
[1, 2];
[1, 2, ,];
```

## prints {"mode":"minify"}: code

```
[];[,];[1];[1];[,1];[1,2];[,1,2];[1,,2];[1,2];[1,2,,];
```

## prints {"mode":"copy"}: code

```
[];
[,];
[1];
[1,];
[,1];
[1,2];
[,1,2];
[1,,2];
[1,2,];
[1,2,,];

```
