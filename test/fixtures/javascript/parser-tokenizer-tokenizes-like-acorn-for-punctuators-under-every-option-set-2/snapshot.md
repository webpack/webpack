## tokenizes: tokens

```
name[0,1] |[2,3] name[4,5] &[6,7] name[8,9] ^[10,11] name[12,13] ;[13,14] name[15,16] _=[17,19] num[20,21] ;[21,22] name[23,24] _=[25,27] num[28,29] ;[29,30] name[31,32] _=[33,35] num[36,37] ;[37,38] !/~[39,40] name[40,41] ;[41,42] !/~[43,44] name[44,45] ;[45,46] name[47,48] ?[49,50] name[51,52] :[53,54] name[55,56] ;[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: BinaryExpression[0,13] operator="|"
      left: Identifier[0,1] name="a"
      right: BinaryExpression[4,13] operator="^"
        left: BinaryExpression[4,9] operator="&"
          left: Identifier[4,5] name="b"
          right: Identifier[8,9] name="c"
        right: Identifier[12,13] name="d"
  body[1]: ExpressionStatement[15,22]
    expression: AssignmentExpression[15,21] operator="|="
      left: Identifier[15,16] name="a"
      right: Literal[20,21] value=1 raw="1"
  body[2]: ExpressionStatement[23,30]
    expression: AssignmentExpression[23,29] operator="&="
      left: Identifier[23,24] name="a"
      right: Literal[28,29] value=1 raw="1"
  body[3]: ExpressionStatement[31,38]
    expression: AssignmentExpression[31,37] operator="^="
      left: Identifier[31,32] name="a"
      right: Literal[36,37] value=1 raw="1"
  body[4]: ExpressionStatement[39,42]
    expression: UnaryExpression[39,41] prefix operator="~"
      argument: Identifier[40,41] name="a"
  body[5]: ExpressionStatement[43,46]
    expression: UnaryExpression[43,45] prefix operator="!"
      argument: Identifier[44,45] name="a"
  body[6]: ExpressionStatement[47,57]
    expression: ConditionalExpression[47,56]
      test: Identifier[47,48] name="a"
      consequent: Identifier[51,52] name="b"
      alternate: Identifier[55,56] name="c"
```

## prints {"mode":"beautify"}: code

```
a | b & c ^ d;
a |= 1;
a &= 1;
a ^= 1;
~a;
!a;
a ? b : c;
```

## prints {"mode":"minify"}: code

```
a|b&c^d;a|=1;a&=1;a^=1;~a;!a;a?b:c;
```

## prints {"mode":"copy"}: code

```
a | b & c ^ d; a |= 1; a &= 1; a ^= 1; ~a; !a; a ? b : c;
```
