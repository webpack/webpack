## tokenizes: tokens

```
([0,1] class[1,6] {[7,8] }[8,9] )[9,10] +/-[11,12] num[13,14] ;[14,15] ([16,17] class[17,22] name[23,24] {[25,26] }[26,27] )[27,28] +/-[29,30] num[31,32] ;[32,33] ([34,35] class[35,40] extends[41,48] name[49,50] {[51,52] }[52,53] )[53,54] +/-[55,56] num[57,58] ;[58,59] ([60,61] class[61,66] name[67,68] extends[69,76] name[77,78] {[79,80] }[80,81] )[81,82] +/-[83,84] num[85,86] ;[86,87] end=88
```

## parses: tree

```
Program[0,88] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: BinaryExpression[0,14] operator="+"
      left: ClassExpression[1,9]
        body: ClassBody[7,9]
      right: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[16,33]
    expression: BinaryExpression[16,32] operator="+"
      left: ClassExpression[17,27]
        id: Identifier[23,24] name="a"
        body: ClassBody[25,27]
      right: Literal[31,32] value=1 raw="1"
  body[2]: ExpressionStatement[34,59]
    expression: BinaryExpression[34,58] operator="+"
      left: ClassExpression[35,53]
        superClass: Identifier[49,50] name="b"
        body: ClassBody[51,53]
      right: Literal[57,58] value=1 raw="1"
  body[3]: ExpressionStatement[60,87]
    expression: BinaryExpression[60,86] operator="+"
      left: ClassExpression[61,81]
        id: Identifier[67,68] name="a"
        superClass: Identifier[77,78] name="b"
        body: ClassBody[79,81]
      right: Literal[85,86] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(class {}) + 1;
(class a {}) + 1;
(class extends b {}) + 1;
(class a extends b {}) + 1;
```

## prints {"mode":"minify"}: code

```
(class{})+1;(class a{})+1;(class extends b{})+1;(class a extends b{})+1;
```

## prints {"mode":"copy"}: code

```
(class {}) + 1;
(class a {}) + 1;
(class extends b {}) + 1;
(class a extends b {}) + 1;

```
