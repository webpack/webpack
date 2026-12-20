## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] name[5,6] )[6,7] ;[7,8] new[9,12] name[13,14] ([14,15] num[15,16] )[16,17] ;[17,18] [[19,20] num[20,21] ,[21,22] num[23,24] ][24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: Identifier[5,6] name="b"
  body[1]: ExpressionStatement[9,18]
    expression: NewExpression[9,17]
      callee: Identifier[13,14] name="C"
      arguments: Literal[15,16] value=1 raw="1"
  body[2]: ExpressionStatement[19,26]
    expression: ArrayExpression[19,25]
      elements[0]: Literal[20,21] value=2 raw="2"
      elements[1]: Literal[23,24] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
f(a, b);
new C(1);
[2, 3];
```

## prints {"mode":"minify"}: code

```
f(a,b);new C(1);[2,3];
```

## prints {"mode":"copy"}: code

```
f(a, b); new C(1); [2, 3];
```
