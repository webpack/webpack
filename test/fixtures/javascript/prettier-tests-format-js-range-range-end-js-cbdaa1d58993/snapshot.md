## tokenizes: tokens

```
comment[0,12|2,12|0,2]// name[13,17] ([17,18] num[21,22] ,[22,23] num[24,25] ,[25,26] num[26,27] )[28,29] ;[29,30] name[33,37] ([37,38] num[41,42] ,[42,43] num[44,45] ,[45,46] num[46,47] )[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[13,30]
    expression: CallExpression[13,29]
      callee: Identifier[13,17] name="call"
      arguments[0]: Literal[21,22] value=1 raw="1"
      arguments[1]: Literal[24,25] value=2 raw="2"
      arguments[2]: Literal[26,27] value=3 raw="3"
  body[1]: ExpressionStatement[33,50]
    expression: CallExpression[33,49]
      callee: Identifier[33,37] name="call"
      arguments[0]: Literal[41,42] value=1 raw="1"
      arguments[1]: Literal[44,45] value=2 raw="2"
      arguments[2]: Literal[46,47] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
call(1, 2, 3);

call(1, 2, 3);
```

## prints {"mode":"minify"}: code

```
call(1,2,3);call(1,2,3);
```

## prints {"mode":"copy"}: code

```
// Unchanged
call(
  1, 2,3
);


call(
  1, 2,3
);
```
