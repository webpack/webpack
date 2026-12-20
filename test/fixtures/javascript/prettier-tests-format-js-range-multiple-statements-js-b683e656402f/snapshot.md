## tokenizes: tokens

```
name[0,4] ([4,5] num[8,9] ,[9,10] num[11,12] ,[12,13] num[13,14] )[15,16] ;[16,17] name[19,23] ([23,24] num[27,28] ,[28,29] num[30,31] ,[31,32] num[32,33] )[34,35] ;[35,36] name[38,42] ([42,43] num[46,47] ,[47,48] num[49,50] ,[50,51] num[51,52] )[53,54] ;[54,55] name[57,61] ([61,62] num[65,66] ,[66,67] num[68,69] ,[69,70] num[70,71] )[72,73] ;[73,74] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: Identifier[0,4] name="call"
      arguments[0]: Literal[8,9] value=1 raw="1"
      arguments[1]: Literal[11,12] value=2 raw="2"
      arguments[2]: Literal[13,14] value=3 raw="3"
  body[1]: ExpressionStatement[19,36]
    expression: CallExpression[19,35]
      callee: Identifier[19,23] name="call"
      arguments[0]: Literal[27,28] value=1 raw="1"
      arguments[1]: Literal[30,31] value=2 raw="2"
      arguments[2]: Literal[32,33] value=3 raw="3"
  body[2]: ExpressionStatement[38,55]
    expression: CallExpression[38,54]
      callee: Identifier[38,42] name="call"
      arguments[0]: Literal[46,47] value=1 raw="1"
      arguments[1]: Literal[49,50] value=2 raw="2"
      arguments[2]: Literal[51,52] value=3 raw="3"
  body[3]: ExpressionStatement[57,74]
    expression: CallExpression[57,73]
      callee: Identifier[57,61] name="call"
      arguments[0]: Literal[65,66] value=1 raw="1"
      arguments[1]: Literal[68,69] value=2 raw="2"
      arguments[2]: Literal[70,71] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
call(1, 2, 3);

call(1, 2, 3);

call(1, 2, 3);

call(1, 2, 3);
```

## prints {"mode":"minify"}: code

```
call(1,2,3);call(1,2,3);call(1,2,3);call(1,2,3);
```

## prints {"mode":"copy"}: code

```
call(
  1, 2,3
);

call(
  1, 2,3
);

call(
  1, 2,3
);

call(
  1, 2,3
);

```
