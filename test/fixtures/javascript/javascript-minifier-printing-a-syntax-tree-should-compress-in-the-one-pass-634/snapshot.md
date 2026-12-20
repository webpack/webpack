## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] |[3,4] ([4,5] name[5,6] |[6,7] name[7,8] )[8,9] ;[9,10] name[10,11] =[11,12] name[12,13] &[13,14] ([14,15] name[15,16] &[16,17] name[17,18] )[18,19] ;[19,20] name[20,21] =[21,22] name[22,23] ^[23,24] ([24,25] name[25,26] ^[26,27] name[27,28] )[28,29] ;[29,30] name[30,31] =[31,32] name[32,33] |[33,34] ([34,35] name[35,36] &[36,37] name[37,38] )[38,39] ;[39,40] name[40,41] =[41,42] name[42,43] &[43,44] ([44,45] name[45,46] |[46,47] name[47,48] )[48,49] ;[49,50] name[50,51] =[51,52] name[52,53] +/-[53,54] ([54,55] name[55,56] +/-[56,57] name[57,58] )[58,59] ;[59,60] name[60,61] =[61,62] name[62,63] |[63,64] ([64,65] ([65,66] name[66,67] |[67,68] name[68,69] )[69,70] |[70,71] name[71,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,9] operator="|"
        left: Identifier[2,3] name="a"
        right: BinaryExpression[5,8] operator="|"
          left: Identifier[5,6] name="b"
          right: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[10,20]
    expression: AssignmentExpression[10,19] operator="="
      left: Identifier[10,11] name="x"
      right: BinaryExpression[12,19] operator="&"
        left: Identifier[12,13] name="a"
        right: BinaryExpression[15,18] operator="&"
          left: Identifier[15,16] name="b"
          right: Identifier[17,18] name="c"
  body[2]: ExpressionStatement[20,30]
    expression: AssignmentExpression[20,29] operator="="
      left: Identifier[20,21] name="x"
      right: BinaryExpression[22,29] operator="^"
        left: Identifier[22,23] name="a"
        right: BinaryExpression[25,28] operator="^"
          left: Identifier[25,26] name="b"
          right: Identifier[27,28] name="c"
  body[3]: ExpressionStatement[30,40]
    expression: AssignmentExpression[30,39] operator="="
      left: Identifier[30,31] name="x"
      right: BinaryExpression[32,39] operator="|"
        left: Identifier[32,33] name="a"
        right: BinaryExpression[35,38] operator="&"
          left: Identifier[35,36] name="b"
          right: Identifier[37,38] name="c"
  body[4]: ExpressionStatement[40,50]
    expression: AssignmentExpression[40,49] operator="="
      left: Identifier[40,41] name="x"
      right: BinaryExpression[42,49] operator="&"
        left: Identifier[42,43] name="a"
        right: BinaryExpression[45,48] operator="|"
          left: Identifier[45,46] name="b"
          right: Identifier[47,48] name="c"
  body[5]: ExpressionStatement[50,60]
    expression: AssignmentExpression[50,59] operator="="
      left: Identifier[50,51] name="x"
      right: BinaryExpression[52,59] operator="-"
        left: Identifier[52,53] name="a"
        right: BinaryExpression[55,58] operator="-"
          left: Identifier[55,56] name="b"
          right: Identifier[57,58] name="c"
  body[6]: ExpressionStatement[60,73]
    expression: AssignmentExpression[60,73] operator="="
      left: Identifier[60,61] name="x"
      right: BinaryExpression[62,73] operator="|"
        left: Identifier[62,63] name="a"
        right: BinaryExpression[65,72] operator="|"
          left: BinaryExpression[66,69] operator="|"
            left: Identifier[66,67] name="b"
            right: Identifier[68,69] name="c"
          right: Identifier[71,72] name="d"
```

## prints {"mode":"beautify"}: code

```
x = a | (b | c);
x = a & (b & c);
x = a ^ (b ^ c);
x = a | b & c;
x = a & (b | c);
x = a - (b - c);
x = a | (b | c | d);
```

## prints {"mode":"minify"}: code

```
x=a|(b|c);x=a&(b&c);x=a^(b^c);x=a|b&c;x=a&(b|c);x=a-(b-c);x=a|(b|c|d);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=a|b|c,x=a&b&c,x=a^b^c,x=a|b&c,x=a&(b|c),x=a-(b-c),x=a|b|c|d;
```

## prints {"mode":"copy"}: code

```
x=a|(b|c);x=a&(b&c);x=a^(b^c);x=a|(b&c);x=a&(b|c);x=a-(b-c);x=a|((b|c)|d)
```
