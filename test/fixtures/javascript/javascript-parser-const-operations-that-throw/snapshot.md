## tokenizes: tokens

```
name[0,4] ([4,5] num[5,7]=1n +/-[8,9] num[10,11] )[11,12] ;[12,13] name[14,18] ([18,19] num[19,21]=1n &[22,23] num[24,25] )[25,26] ;[26,27] name[28,32] ([32,33] num[33,35]=1n /[36,37] num[38,40]=0n )[40,41] ;[41,42] name[43,47] ([47,48] +/-[48,49] num[49,51]=1n )[51,52] ;[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: CallExpression[0,12]
      callee: Identifier[0,4] name="test"
      arguments: BinaryExpression[5,11] operator="-"
        left: Literal[5,7] value=1n raw="1n"
        right: Literal[10,11] value=1 raw="1"
  body[1]: ExpressionStatement[14,27]
    expression: CallExpression[14,26]
      callee: Identifier[14,18] name="test"
      arguments: BinaryExpression[19,25] operator="&"
        left: Literal[19,21] value=1n raw="1n"
        right: Literal[24,25] value=1 raw="1"
  body[2]: ExpressionStatement[28,42]
    expression: CallExpression[28,41]
      callee: Identifier[28,32] name="test"
      arguments: BinaryExpression[33,40] operator="/"
        left: Literal[33,35] value=1n raw="1n"
        right: Literal[38,40] value=0n raw="0n"
  body[3]: ExpressionStatement[43,53]
    expression: CallExpression[43,52]
      callee: Identifier[43,47] name="test"
      arguments: UnaryExpression[48,51] prefix operator="+"
        argument: Literal[49,51] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
test(1n - 1);
test(1n & 1);
test(1n / 0n);
test(+1n);
```

## prints {"mode":"minify"}: code

```
test(1n-1);test(1n&1);test(1n/0n);test(+1n);
```
