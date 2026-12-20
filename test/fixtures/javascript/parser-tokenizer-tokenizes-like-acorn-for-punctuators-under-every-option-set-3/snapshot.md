## tokenizes: tokens

```
name[0,1] **[2,4] name[5,6] ;[6,7] name[8,9] _=[10,13] name[14,15] ;[15,16] name[17,18] *[19,20] name[21,22] ;[22,23] name[24,25] _=[26,28] name[29,30] ;[30,31] name[32,33] %[34,35] name[36,37] ;[37,38] name[39,40] _=[41,43] name[44,45] ;[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="**"
      left: Identifier[0,1] name="a"
      right: Identifier[5,6] name="b"
  body[1]: ExpressionStatement[8,16]
    expression: AssignmentExpression[8,15] operator="**="
      left: Identifier[8,9] name="a"
      right: Identifier[14,15] name="b"
  body[2]: ExpressionStatement[17,23]
    expression: BinaryExpression[17,22] operator="*"
      left: Identifier[17,18] name="a"
      right: Identifier[21,22] name="b"
  body[3]: ExpressionStatement[24,31]
    expression: AssignmentExpression[24,30] operator="*="
      left: Identifier[24,25] name="a"
      right: Identifier[29,30] name="b"
  body[4]: ExpressionStatement[32,38]
    expression: BinaryExpression[32,37] operator="%"
      left: Identifier[32,33] name="a"
      right: Identifier[36,37] name="b"
  body[5]: ExpressionStatement[39,46]
    expression: AssignmentExpression[39,45] operator="%="
      left: Identifier[39,40] name="a"
      right: Identifier[44,45] name="b"
```

## prints {"mode":"beautify"}: code

```
a ** b;
a **= b;
a * b;
a *= b;
a % b;
a %= b;
```

## prints {"mode":"minify"}: code

```
a**b;a**=b;a*b;a*=b;a%b;a%=b;
```

## prints {"mode":"copy"}: code

```
a ** b; a **= b; a * b; a *= b; a % b; a %= b;
```
