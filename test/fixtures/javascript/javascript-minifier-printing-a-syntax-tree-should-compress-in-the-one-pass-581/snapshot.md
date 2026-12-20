## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] ([4,5] name[5,6] ||[6,8] name[8,9] )[9,10] ||[10,12] name[12,13] :[13,14] name[14,15] ;[15,16] name[16,17] =[17,18] name[18,19] ?[19,20] name[20,21] :[21,22] ([22,23] name[23,24] ([24,25] )[25,26] ,[26,27] name[27,28] )[28,29] ;[29,30] name[30,31] =[31,32] name[32,33] ?[33,34] name[34,35] :[35,36] ([36,37] name[37,38] ,[38,39] name[39,40] )[40,41] ;[41,42] name[42,43] =[43,44] name[44,45] ?[45,46] name[46,47] :[47,48] ([48,49] name[49,50] ,[50,51] name[51,52] ,[52,53] name[53,54] )[54,55] ;[55,56] name[56,57] =[57,58] name[58,59] ?[59,60] name[60,61] ||[61,63] name[63,64] :[64,65] name[65,66] +/-[66,67] num[67,68] ;[68,69] name[69,70] =[70,71] name[71,72] ?[72,73] name[73,74] ||[74,76] name[76,77] :[77,78] name[78,79] ;[79,80] name[80,81] =[81,82] name[82,83] ?[83,84] num[84,85] ||[85,87] name[87,88] :[88,89] name[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,15]
        test: Identifier[2,3] name="a"
        consequent: LogicalExpression[4,13] operator="||"
          left: LogicalExpression[5,9] operator="||"
            left: Identifier[5,6] name="b"
            right: Identifier[8,9] name="d"
          right: Identifier[12,13] name="c"
        alternate: Identifier[14,15] name="c"
  body[1]: ExpressionStatement[16,30]
    expression: AssignmentExpression[16,29] operator="="
      left: Identifier[16,17] name="x"
      right: ConditionalExpression[18,29]
        test: Identifier[18,19] name="a"
        consequent: Identifier[20,21] name="c"
        alternate: SequenceExpression[23,28]
          expressions[0]: CallExpression[23,26]
            callee: Identifier[23,24] name="f"
          expressions[1]: Identifier[27,28] name="c"
  body[2]: ExpressionStatement[30,42]
    expression: AssignmentExpression[30,41] operator="="
      left: Identifier[30,31] name="x"
      right: ConditionalExpression[32,41]
        test: Identifier[32,33] name="a"
        consequent: Identifier[34,35] name="c"
        alternate: SequenceExpression[37,40]
          expressions[0]: Identifier[37,38] name="b"
          expressions[1]: Identifier[39,40] name="d"
  body[3]: ExpressionStatement[42,56]
    expression: AssignmentExpression[42,55] operator="="
      left: Identifier[42,43] name="x"
      right: ConditionalExpression[44,55]
        test: Identifier[44,45] name="a"
        consequent: Identifier[46,47] name="c"
        alternate: SequenceExpression[49,54]
          expressions[0]: Identifier[49,50] name="b"
          expressions[1]: Identifier[51,52] name="e"
          expressions[2]: Identifier[53,54] name="c"
  body[4]: ExpressionStatement[56,69]
    expression: AssignmentExpression[56,68] operator="="
      left: Identifier[56,57] name="x"
      right: ConditionalExpression[58,68]
        test: Identifier[58,59] name="a"
        consequent: LogicalExpression[60,64] operator="||"
          left: Identifier[60,61] name="b"
          right: Identifier[63,64] name="c"
        alternate: BinaryExpression[65,68] operator="+"
          left: Identifier[65,66] name="c"
          right: Literal[67,68] value=1 raw="1"
  body[5]: ExpressionStatement[69,80]
    expression: AssignmentExpression[69,79] operator="="
      left: Identifier[69,70] name="x"
      right: ConditionalExpression[71,79]
        test: Identifier[71,72] name="a"
        consequent: LogicalExpression[73,77] operator="||"
          left: Identifier[73,74] name="b"
          right: Identifier[76,77] name="c"
        alternate: Identifier[78,79] name="d"
  body[6]: ExpressionStatement[80,90]
    expression: AssignmentExpression[80,90] operator="="
      left: Identifier[80,81] name="x"
      right: ConditionalExpression[82,90]
        test: Identifier[82,83] name="a"
        consequent: LogicalExpression[84,88] operator="||"
          left: Literal[84,85] value=0 raw="0"
          right: Identifier[87,88] name="c"
        alternate: Identifier[89,90] name="c"
```

## prints {"mode":"beautify"}: code

```
x = a ? b || d || c : c;
x = a ? c : (f(), c);
x = a ? c : (b, d);
x = a ? c : (b, e, c);
x = a ? b || c : c + 1;
x = a ? b || c : d;
x = a ? 0 || c : c;
```

## prints {"mode":"minify"}: code

```
x=a?b||d||c:c;x=a?c:(f(),c);x=a?c:(b,d);x=a?c:(b,e,c);x=a?b||c:c+1;x=a?b||c:d;x=a?0||c:c;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=a?b||d||c:c,x=(a||f(),c),x=a?c:(b,d),x=a?c:(b,e,c),x=a?b||c:c+1,x=a?b||c:d,x=a?c:c;
```

## prints {"mode":"copy"}: code

```
x=a?(b||d)||c:c;x=a?c:(f(),c);x=a?c:(b,d);x=a?c:(b,e,c);x=a?b||c:c+1;x=a?b||c:d;x=a?0||c:c
```
