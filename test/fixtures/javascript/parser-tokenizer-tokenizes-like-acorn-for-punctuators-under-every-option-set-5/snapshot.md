## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] name[4,5] ;[5,6] name[7,8] </>/<=/>=[9,11] name[12,13] ;[13,14] name[15,16] </>/<=/>=[17,18] name[19,20] ;[20,21] name[22,23] </>/<=/>=[24,26] name[27,28] ;[28,29] name[30,31] <</>>/>>>[32,34] name[35,36] ;[36,37] name[38,39] <</>>/>>>[40,42] name[43,44] ;[44,45] name[46,47] <</>>/>>>[48,51] name[52,53] ;[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: BinaryExpression[0,5] operator="<"
      left: Identifier[0,1] name="a"
      right: Identifier[4,5] name="b"
  body[1]: ExpressionStatement[7,14]
    expression: BinaryExpression[7,13] operator="<="
      left: Identifier[7,8] name="a"
      right: Identifier[12,13] name="b"
  body[2]: ExpressionStatement[15,21]
    expression: BinaryExpression[15,20] operator=">"
      left: Identifier[15,16] name="a"
      right: Identifier[19,20] name="b"
  body[3]: ExpressionStatement[22,29]
    expression: BinaryExpression[22,28] operator=">="
      left: Identifier[22,23] name="a"
      right: Identifier[27,28] name="b"
  body[4]: ExpressionStatement[30,37]
    expression: BinaryExpression[30,36] operator="<<"
      left: Identifier[30,31] name="a"
      right: Identifier[35,36] name="b"
  body[5]: ExpressionStatement[38,45]
    expression: BinaryExpression[38,44] operator=">>"
      left: Identifier[38,39] name="a"
      right: Identifier[43,44] name="b"
  body[6]: ExpressionStatement[46,54]
    expression: BinaryExpression[46,53] operator=">>>"
      left: Identifier[46,47] name="a"
      right: Identifier[52,53] name="b"
```

## prints {"mode":"beautify"}: code

```
a < b;
a <= b;
a > b;
a >= b;
a << b;
a >> b;
a >>> b;
```

## prints {"mode":"minify"}: code

```
a<b;a<=b;a>b;a>=b;a<<b;a>>b;a>>>b;
```

## prints {"mode":"copy"}: code

```
a < b; a <= b; a > b; a >= b; a << b; a >> b; a >>> b;
```
