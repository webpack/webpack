## tokenizes: tokens

```
([0,1] name[1,2] ([2,3] )[3,4] ,[4,5] name[5,6] )[6,7] **[7,9] name[9,10] ;[10,11] ([11,12] name[12,13] ([13,14] )[14,15] ,[15,16] name[16,17] [[17,18] name[18,19] ][19,20] )[20,21] +/-[21,22] name[22,23] ;[23,24] ([24,25] name[25,26] ([26,27] )[27,28] ,[28,29] name[29,30] =[30,31] num[31,32] )[32,33] +/-[33,34] name[34,35] ;[35,36] ([36,37] name[37,38] ([38,39] )[39,40] ,[40,41] name[41,42] )[42,43] ?.[43,45] name[45,46] +/-[46,47] name[47,48] ;[48,49] ([49,50] name[50,51] ([51,52] )[52,53] ,[53,54] name[54,63] )[63,64] **[64,66] name[66,67] ;[67,68] name[68,69] =[69,70] ([70,71] name[71,72] ([72,73] )[73,74] ,[74,75] name[75,76] )[76,77] +/-[77,78] name[78,79] ;[79,80] if[80,82] ([82,83] name[83,84] )[84,85] ([85,86] name[86,87] ([87,88] )[88,89] ,[89,90] name[90,91] )[91,92] +/-[92,93] name[93,94] ;[94,95] else[95,99] name[100,101] ([101,102] )[102,103] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: BinaryExpression[0,10] operator="**"
      left: SequenceExpression[1,6]
        expressions[0]: CallExpression[1,4]
          callee: Identifier[1,2] name="a"
        expressions[1]: Identifier[5,6] name="b"
      right: Identifier[9,10] name="c"
  body[1]: ExpressionStatement[11,24]
    expression: BinaryExpression[11,23] operator="+"
      left: SequenceExpression[12,20]
        expressions[0]: CallExpression[12,15]
          callee: Identifier[12,13] name="a"
        expressions[1]: MemberExpression[16,20] computed
          object: Identifier[16,17] name="b"
          property: Identifier[18,19] name="c"
      right: Identifier[22,23] name="d"
  body[2]: ExpressionStatement[24,36]
    expression: BinaryExpression[24,35] operator="+"
      left: SequenceExpression[25,32]
        expressions[0]: CallExpression[25,28]
          callee: Identifier[25,26] name="a"
        expressions[1]: AssignmentExpression[29,32] operator="="
          left: Identifier[29,30] name="b"
          right: Literal[31,32] value=1 raw="1"
      right: Identifier[34,35] name="d"
  body[3]: ExpressionStatement[36,49]
    expression: BinaryExpression[36,48] operator="+"
      left: ChainExpression[36,46]
        expression: MemberExpression[36,46] optional
          object: SequenceExpression[37,42]
            expressions[0]: CallExpression[37,40]
              callee: Identifier[37,38] name="a"
            expressions[1]: Identifier[41,42] name="b"
          property: Identifier[45,46] name="c"
      right: Identifier[47,48] name="d"
  body[4]: ExpressionStatement[49,68]
    expression: BinaryExpression[49,67] operator="**"
      left: SequenceExpression[50,63]
        expressions[0]: CallExpression[50,53]
          callee: Identifier[50,51] name="a"
        expressions[1]: Identifier[54,63] name="undefined"
      right: Identifier[66,67] name="d"
  body[5]: ExpressionStatement[68,80]
    expression: AssignmentExpression[68,79] operator="="
      left: Identifier[68,69] name="y"
      right: BinaryExpression[70,79] operator="+"
        left: SequenceExpression[71,76]
          expressions[0]: CallExpression[71,74]
            callee: Identifier[71,72] name="a"
          expressions[1]: Identifier[75,76] name="b"
        right: Identifier[78,79] name="c"
  body[6]: IfStatement[80,103]
    test: Identifier[83,84] name="x"
    consequent: ExpressionStatement[85,95]
      expression: BinaryExpression[85,94] operator="+"
        left: SequenceExpression[86,91]
          expressions[0]: CallExpression[86,89]
            callee: Identifier[86,87] name="a"
          expressions[1]: Identifier[90,91] name="b"
        right: Identifier[93,94] name="c"
    alternate: ExpressionStatement[100,103]
      expression: CallExpression[100,103]
        callee: Identifier[100,101] name="d"
```

## prints {"mode":"beautify"}: code

```
(a(), b) ** c;
(a(), b[c]) + d;
(a(), b = 1) + d;
(a(), b)?.c + d;
(a(), undefined) ** d;
y = (a(), b) + c;
if (x) (a(), b) + c; else d();
```

## prints {"mode":"minify"}: code

```
(a(),b)**c;(a(),b[c])+d;(a(),b=1)+d;(a(),b)?.c+d;(a(),undefined)**d;y=(a(),b)+c;if(x)(a(),b)+c;else d();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
(a(),b)**c,(a(),b[c])+d,(a(),b=1)+d,(a(),b)?.c+d,(a(),void 0)**d,y=(a(),b)+c,x?(a(),b)+c:d();
```

## prints {"mode":"copy"}: code

```
(a(),b)**c;(a(),b[c])+d;(a(),b=1)+d;(a(),b)?.c+d;(a(),undefined)**d;y=(a(),b)+c;if(x)(a(),b)+c;else d()
```
