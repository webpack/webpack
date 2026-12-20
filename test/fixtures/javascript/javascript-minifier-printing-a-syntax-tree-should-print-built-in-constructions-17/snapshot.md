## tokenizes: tokens

```
([0,1] name[1,2] ([2,3] )[3,4] ,[4,5] name[5,6] )[6,7] +/-[7,8] name[8,9] ;[9,10] ([10,11] name[11,12] ([12,13] )[13,14] ,[14,15] name[15,16] ,[16,17] name[17,18] )[18,19] +/-[19,20] name[20,21] ;[21,22] ([22,23] name[23,24] ([24,25] )[25,26] ,[26,27] name[27,28] )[28,29] ||[29,31] name[31,32] ;[32,33] ([33,34] name[34,35] ([35,36] )[36,37] ,[37,38] name[38,39] .[39,40] name[40,41] )[41,42] &&[42,44] name[44,45] ;[45,46] ([46,47] name[47,48] ([48,49] )[49,50] ,[50,51] name[51,52] )[52,53] +/-[53,54] name[54,55] +/-[55,56] name[56,57] ;[57,58] ([58,59] ([59,60] name[60,61] ([61,62] )[62,63] ,[63,64] name[64,65] )[65,66] ||[66,68] name[68,69] )[69,70] &&[70,72] name[72,73] ;[73,74] ([74,75] name[75,76] ([76,77] )[77,78] ,[78,79] name[79,80] )[80,81] *[81,82] name[82,83] +/-[83,84] name[84,85] ;[85,86] ([86,87] name[87,88] ([88,89] )[89,90] ,[90,91] name[91,92] )[92,93] instanceof[93,103] name[104,105] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator="+"
      left: SequenceExpression[1,6]
        expressions[0]: CallExpression[1,4]
          callee: Identifier[1,2] name="a"
        expressions[1]: Identifier[5,6] name="b"
      right: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[10,22]
    expression: BinaryExpression[10,21] operator="+"
      left: SequenceExpression[11,18]
        expressions[0]: CallExpression[11,14]
          callee: Identifier[11,12] name="a"
        expressions[1]: Identifier[15,16] name="b"
        expressions[2]: Identifier[17,18] name="c"
      right: Identifier[20,21] name="d"
  body[2]: ExpressionStatement[22,33]
    expression: LogicalExpression[22,32] operator="||"
      left: SequenceExpression[23,28]
        expressions[0]: CallExpression[23,26]
          callee: Identifier[23,24] name="a"
        expressions[1]: Identifier[27,28] name="b"
      right: Identifier[31,32] name="c"
  body[3]: ExpressionStatement[33,46]
    expression: LogicalExpression[33,45] operator="&&"
      left: SequenceExpression[34,41]
        expressions[0]: CallExpression[34,37]
          callee: Identifier[34,35] name="a"
        expressions[1]: MemberExpression[38,41]
          object: Identifier[38,39] name="b"
          property: Identifier[40,41] name="c"
      right: Identifier[44,45] name="d"
  body[4]: ExpressionStatement[46,58]
    expression: BinaryExpression[46,57] operator="+"
      left: BinaryExpression[46,55] operator="+"
        left: SequenceExpression[47,52]
          expressions[0]: CallExpression[47,50]
            callee: Identifier[47,48] name="a"
          expressions[1]: Identifier[51,52] name="b"
        right: Identifier[54,55] name="c"
      right: Identifier[56,57] name="d"
  body[5]: ExpressionStatement[58,74]
    expression: LogicalExpression[58,73] operator="&&"
      left: LogicalExpression[59,69] operator="||"
        left: SequenceExpression[60,65]
          expressions[0]: CallExpression[60,63]
            callee: Identifier[60,61] name="a"
          expressions[1]: Identifier[64,65] name="b"
        right: Identifier[68,69] name="c"
      right: Identifier[72,73] name="d"
  body[6]: ExpressionStatement[74,86]
    expression: BinaryExpression[74,85] operator="+"
      left: BinaryExpression[74,83] operator="*"
        left: SequenceExpression[75,80]
          expressions[0]: CallExpression[75,78]
            callee: Identifier[75,76] name="a"
          expressions[1]: Identifier[79,80] name="b"
        right: Identifier[82,83] name="c"
      right: Identifier[84,85] name="d"
  body[7]: ExpressionStatement[86,105]
    expression: BinaryExpression[86,105] operator="instanceof"
      left: SequenceExpression[87,92]
        expressions[0]: CallExpression[87,90]
          callee: Identifier[87,88] name="a"
        expressions[1]: Identifier[91,92] name="b"
      right: Identifier[104,105] name="c"
```

## prints {"mode":"beautify"}: code

```
(a(), b) + c;
(a(), b, c) + d;
(a(), b) || c;
(a(), b.c) && d;
(a(), b) + c + d;
((a(), b) || c) && d;
(a(), b) * c + d;
(a(), b) instanceof c;
```

## prints {"mode":"minify"}: code

```
(a(),b)+c;(a(),b,c)+d;(a(),b)||c;(a(),b.c)&&d;(a(),b)+c+d;((a(),b)||c)&&d;(a(),b)*c+d;(a(),b)instanceof c;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a(),b+c,a(),b,c+d,a(),b||c,a(),b.c&&d,a(),b+c+d,(a(),b||c)&&d,a(),b*c+d,a(),b instanceof c;
```

## prints {"mode":"copy"}: code

```
(a(),b)+c;(a(),b,c)+d;(a(),b)||c;(a(),b.c)&&d;(a(),b)+c+d;((a(),b)||c)&&d;(a(),b)*c+d;(a(),b)instanceof c
```
