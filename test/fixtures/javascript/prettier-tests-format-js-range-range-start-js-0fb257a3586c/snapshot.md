## tokenizes: tokens

```
name[0,4] ([4,5] num[8,9] ,[9,10] num[11,12] ,[12,13] num[13,14] )[15,16] ;[16,17] comment[20,32|22,32|20,22]// name[33,37] ([37,38] num[41,42] ,[42,43] num[44,45] ,[45,46] num[46,47] )[48,49] ;[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: CallExpression[0,16]
      callee: Identifier[0,4] name="call"
      arguments[0]: Literal[8,9] value=1 raw="1"
      arguments[1]: Literal[11,12] value=2 raw="2"
      arguments[2]: Literal[13,14] value=3 raw="3"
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
call(
  1, 2,3
);


// Unchanged
call(
  1, 2,3
);

```
