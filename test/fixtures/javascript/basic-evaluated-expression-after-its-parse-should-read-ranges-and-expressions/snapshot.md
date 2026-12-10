## tokenizes: tokens

```
name[0,5] ([5,6] num[6,7] ,[7,8] num[9,10] ,[10,11] num[12,13] ,[13,14] num[15,16] ,[16,17] num[18,19] ,[19,20] num[21,22] ,[22,23] num[24,25] ,[25,26] num[27,28] ,[28,29] num[30,31] )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,32]
      callee: Identifier[0,5] name="other"
      arguments[0]: Literal[6,7] value=1 raw="1"
      arguments[1]: Literal[9,10] value=2 raw="2"
      arguments[2]: Literal[12,13] value=3 raw="3"
      arguments[3]: Literal[15,16] value=4 raw="4"
      arguments[4]: Literal[18,19] value=5 raw="5"
      arguments[5]: Literal[21,22] value=6 raw="6"
      arguments[6]: Literal[24,25] value=7 raw="7"
      arguments[7]: Literal[27,28] value=8 raw="8"
      arguments[8]: Literal[30,31] value=9 raw="9"
```

## prints {"mode":"beautify"}: code

```
other(1, 2, 3, 4, 5, 6, 7, 8, 9);
```

## prints {"mode":"minify"}: code

```
other(1,2,3,4,5,6,7,8,9);
```
