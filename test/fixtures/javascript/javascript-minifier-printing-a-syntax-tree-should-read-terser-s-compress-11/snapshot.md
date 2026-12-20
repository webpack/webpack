## tokenizes: tokens

```
name[0,3] ([3,4] num[4,5] )[5,6] ;[6,7] name[7,8] .[8,9] name[9,10] .[10,11] name[11,12] ([12,13] num[13,14] )[14,15] ;[15,16] name[16,17] .[17,18] name[18,19] .[19,20] name[20,21] ([21,22] num[22,23] )[23,24] ;[24,25] name[25,26] [[26,27] name[27,28] ][28,29] .[29,30] name[30,31] ([31,32] num[32,33] )[33,34] ;[34,35] ([35,36] num[36,37] ,[37,38] name[38,41] )[41,42] ([42,43] num[43,44] )[44,45] ;[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,3] name="foo"
      arguments: Literal[4,5] value=1 raw="1"
  body[1]: ExpressionStatement[7,16]
    expression: CallExpression[7,15]
      callee: MemberExpression[7,12]
        object: MemberExpression[7,10]
          object: Identifier[7,8] name="a"
          property: Identifier[9,10] name="b"
        property: Identifier[11,12] name="c"
      arguments: Literal[13,14] value=2 raw="2"
  body[2]: ExpressionStatement[16,25]
    expression: CallExpression[16,24]
      callee: MemberExpression[16,21]
        object: MemberExpression[16,19]
          object: Identifier[16,17] name="a"
          property: Identifier[18,19] name="b"
        property: Identifier[20,21] name="d"
      arguments: Literal[22,23] value=3 raw="3"
  body[3]: ExpressionStatement[25,35]
    expression: CallExpression[25,34]
      callee: MemberExpression[25,31]
        object: MemberExpression[25,29] computed
          object: Identifier[25,26] name="a"
          property: Identifier[27,28] name="b"
        property: Identifier[30,31] name="c"
      arguments: Literal[32,33] value=4 raw="4"
  body[4]: ExpressionStatement[35,46]
    expression: CallExpression[35,45]
      callee: SequenceExpression[36,41]
        expressions[0]: Literal[36,37] value=0 raw="0"
        expressions[1]: Identifier[38,41] name="foo"
      arguments: Literal[43,44] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
foo(1);
a.b.c(2);
a.b.d(3);
a[b].c(4);
(0, foo)(5);
```

## prints {"mode":"minify"}: code

```
foo(1);a.b.c(2);a.b.d(3);a[b].c(4);(0,foo)(5);
```

## prints {"mode":"minify","compress":{"pure_funcs":["foo","a.b.c"]},"mangle":false}: code

```
a.b.d(3),a[b].c(4),foo(5);
```

## prints {"mode":"copy"}: code

```
foo(1);a.b.c(2);a.b.d(3);a[b].c(4);(0,foo)(5);
```
