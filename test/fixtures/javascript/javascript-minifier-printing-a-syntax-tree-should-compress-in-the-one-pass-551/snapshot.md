## tokenizes: tokens

```
([0,1] num[1,2] ,[2,3] num[3,4] ,[4,5] name[5,9] )[9,10] ([10,11] )[11,12] ,[12,13] ([13,14] num[14,15] ,[15,16] num[16,17] ,[17,18] name[18,19] )[19,20] ([20,21] )[21,22] ,[22,23] ([23,24] num[24,25] ,[25,26] name[26,30] )[30,31] ([31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: SequenceExpression[0,33]
      expressions[0]: CallExpression[0,12]
        callee: SequenceExpression[1,9]
          expressions[0]: Literal[1,2] value=0 raw="0"
          expressions[1]: Literal[3,4] value=1 raw="1"
          expressions[2]: Identifier[5,9] name="eval"
      expressions[1]: CallExpression[13,22]
        callee: SequenceExpression[14,19]
          expressions[0]: Literal[14,15] value=0 raw="0"
          expressions[1]: Literal[16,17] value=1 raw="1"
          expressions[2]: Identifier[18,19] name="f"
      expressions[2]: CallExpression[23,33]
        callee: SequenceExpression[24,30]
          expressions[0]: Literal[24,25] value=0 raw="0"
          expressions[1]: Identifier[26,30] name="eval"
```

## prints {"mode":"beautify"}: code

```
(0, 1, eval)(), (0, 1, f)(), (0, eval)();
```

## prints {"mode":"minify"}: code

```
(0,1,eval)(),(0,1,f)(),(0,eval)();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
(0,eval)(),f(),(0,eval)();
```

## prints {"mode":"copy"}: code

```
(0,1,eval)(),(0,1,f)(),(0,eval)()
```
