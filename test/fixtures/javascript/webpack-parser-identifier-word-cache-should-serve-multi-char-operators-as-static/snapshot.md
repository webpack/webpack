## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] name[4,5] ;[5,6] name[7,8] <</>>/>>>[9,11] name[12,13] ;[13,14] name[15,16] _=[17,20] name[21,22] ;[22,23] name[24,25] ==/!=/===/!==[26,29] name[30,31] ;[31,32] name[33,34] ==/!=/===/!==[35,38] name[39,40] ;[40,41] name[42,43] _=[44,48] name[49,50] ;[50,51] name[52,53] _=[54,57] name[58,59] ;[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: BinaryExpression[0,5] operator="<"
      left: Identifier[0,1] name="a"
      right: Identifier[4,5] name="b"
  body[1]: ExpressionStatement[7,14]
    expression: BinaryExpression[7,13] operator="<<"
      left: Identifier[7,8] name="a"
      right: Identifier[12,13] name="b"
  body[2]: ExpressionStatement[15,23]
    expression: AssignmentExpression[15,22] operator="<<="
      left: Identifier[15,16] name="a"
      right: Identifier[21,22] name="b"
  body[3]: ExpressionStatement[24,32]
    expression: BinaryExpression[24,31] operator="==="
      left: Identifier[24,25] name="a"
      right: Identifier[30,31] name="b"
  body[4]: ExpressionStatement[33,41]
    expression: BinaryExpression[33,40] operator="==="
      left: Identifier[33,34] name="a"
      right: Identifier[39,40] name="c"
  body[5]: ExpressionStatement[42,51]
    expression: AssignmentExpression[42,50] operator=">>>="
      left: Identifier[42,43] name="a"
      right: Identifier[49,50] name="b"
  body[6]: ExpressionStatement[52,60]
    expression: AssignmentExpression[52,59] operator="&&="
      left: Identifier[52,53] name="x"
      right: Identifier[58,59] name="y"
```

## prints {"mode":"beautify"}: code

```
a < b;
a << b;
a <<= b;
a === b;
a === c;
a >>>= b;
x &&= y;
```

## prints {"mode":"minify"}: code

```
a<b;a<<b;a<<=b;a===b;a===c;a>>>=b;x&&=y;
```

## prints {"mode":"copy"}: code

```
a < b; a << b; a <<= b; a === b; a === c; a >>>= b; x &&= y;
```
