## tokenizes: tokens

```
new[0,3] ([3,4] name[4,5] ?[5,6] name[6,7] .[7,8] name[8,9] :[9,10] name[10,11] .[11,12] name[12,13] )[13,14] ([14,15] num[15,16] )[16,17] ;[17,18] ([18,19] name[19,20] ?[20,21] name[21,22] .[22,23] name[23,24] :[24,25] name[25,26] .[26,27] name[27,28] )[28,29] ([29,30] num[30,31] )[31,32] ;[32,33] ([33,34] name[34,35] ?[35,36] name[36,37] +/-[37,38] name[38,39] :[39,40] name[40,41] +/-[41,42] name[42,43] )[43,44] ([44,45] num[45,46] )[46,47] ;[47,48] name[48,49] =[49,50] name[50,51] ?[51,52] name[52,53] .[53,54] name[54,55] :[55,56] name[56,57] .[57,58] name[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: NewExpression[0,17]
      callee: ConditionalExpression[4,13]
        test: Identifier[4,5] name="c"
        consequent: MemberExpression[6,9]
          object: Identifier[6,7] name="o"
          property: Identifier[8,9] name="f"
        alternate: MemberExpression[10,13]
          object: Identifier[10,11] name="o"
          property: Identifier[12,13] name="f"
      arguments: Literal[15,16] value=1 raw="1"
  body[1]: ExpressionStatement[18,33]
    expression: CallExpression[18,32]
      callee: ConditionalExpression[19,28]
        test: Identifier[19,20] name="c"
        consequent: MemberExpression[21,24]
          object: Identifier[21,22] name="o"
          property: Identifier[23,24] name="f"
        alternate: MemberExpression[25,28]
          object: Identifier[25,26] name="o"
          property: Identifier[27,28] name="g"
      arguments: Literal[30,31] value=1 raw="1"
  body[2]: ExpressionStatement[33,48]
    expression: CallExpression[33,47]
      callee: ConditionalExpression[34,43]
        test: Identifier[34,35] name="c"
        consequent: BinaryExpression[36,39] operator="+"
          left: Identifier[36,37] name="a"
          right: Identifier[38,39] name="b"
        alternate: BinaryExpression[40,43] operator="+"
          left: Identifier[40,41] name="a"
          right: Identifier[42,43] name="b"
      arguments: Literal[45,46] value=1 raw="1"
  body[3]: ExpressionStatement[48,59]
    expression: AssignmentExpression[48,59] operator="="
      left: Identifier[48,49] name="x"
      right: ConditionalExpression[50,59]
        test: Identifier[50,51] name="c"
        consequent: MemberExpression[52,55]
          object: Identifier[52,53] name="o"
          property: Identifier[54,55] name="f"
        alternate: MemberExpression[56,59]
          object: Identifier[56,57] name="o"
          property: Identifier[58,59] name="f"
```

## prints {"mode":"beautify"}: code

```
new (c ? o.f : o.f)(1);
(c ? o.f : o.g)(1);
(c ? a + b : a + b)(1);
x = c ? o.f : o.f;
```

## prints {"mode":"minify"}: code

```
new(c?o.f:o.f)(1);(c?o.f:o.g)(1);(c?a+b:a+b)(1);x=c?o.f:o.f;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
new(c?o.f:o.f)(1),(c?o.f:o.g)(1),(c?a+b:a+b)(1),x=(c,o.f);
```

## prints {"mode":"copy"}: code

```
new(c?o.f:o.f)(1);(c?o.f:o.g)(1);(c?a+b:a+b)(1);x=c?o.f:o.f
```
