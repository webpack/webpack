## tokenizes: tokens

```
name[0,45] ([45,46] name[49,50] .[50,51] name[51,52] comment[57,75|59,75|57,59]// comment[80,106|82,106|80,82]// .[111,112] name[112,113] )[114,115] ;[115,116] name[118,122] ([122,123] comment[126,136|128,136|126,128]// name[139,140] .[140,141] comment[146,164|148,164|146,148]// name[169,170] )[171,172] name[174,178] ([178,179] name[182,183] ([183,184] comment[185,304|187,302|185,187]/* num[305,306] ,[306,307] num[308,314]=2 ,[314,315] num[316,317] )[318,319] comment[324,342|326,342|324,326]// .[347,348] name[348,349] )[350,351] end=352
```

## parses: tree

```
Program[0,352] sourceType="module"
  body[0]: ExpressionStatement[0,116]
    expression: CallExpression[0,115]
      callee: Identifier[0,45] name="verylongidentifierthatwillwrap123123123123123"
      arguments: MemberExpression[49,113]
        object: MemberExpression[49,52]
          object: Identifier[49,50] name="a"
          property: Identifier[51,52] name="b"
        property: Identifier[112,113] name="c"
  body[1]: ExpressionStatement[118,172]
    expression: CallExpression[118,172]
      callee: Identifier[118,122] name="call"
      arguments: MemberExpression[139,170]
        object: Identifier[139,140] name="a"
        property: Identifier[169,170] name="b"
  body[2]: ExpressionStatement[174,351]
    expression: CallExpression[174,351]
      callee: Identifier[174,178] name="call"
      arguments: MemberExpression[182,349]
        object: CallExpression[182,319]
          callee: Identifier[182,183] name="a"
          arguments[0]: Literal[305,306] value=1 raw="1"
          arguments[1]: Literal[308,314] value=2 raw="2.0000"
          arguments[2]: Literal[316,317] value=3 raw="3"
        property: Identifier[348,349] name="c"
```

## prints {"mode":"beautify"}: code

```
verylongidentifierthatwillwrap123123123123123(a.b.c);

call(a.b);

call(a(1, 2, 3).c);
```

## prints {"mode":"minify"}: code

```
verylongidentifierthatwillwrap123123123123123(a.b.c);call(a.b);call(a(1,2,3).c);
```

## prints {"mode":"copy"}: code

```
verylongidentifierthatwillwrap123123123123123(
  a.b
    // prettier-ignore
    // Some other comment here
    .c
);

call(
  // comment
  a.
    // prettier-ignore
    b
)

call(
  a(
/*
this won't get formatted too,
because the prettier-ignore comment is attached as MemberExpression leading comment
*/
1,
2.0000, 3
)
    // prettier-ignore
    .c
)

```
