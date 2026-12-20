## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] name[4,5] ?[5,6] name[6,7] :[7,8] name[8,9] :[9,10] name[10,11] ;[11,12] name[12,13] =[13,14] name[14,15] ?[15,16] name[16,17] :[17,18] name[18,19] ?[19,20] name[20,21] :[21,22] name[22,23] ;[23,24] name[24,25] =[25,26] name[26,27] ?[27,28] !/~[28,29] name[29,30] ?[30,31] name[31,32] :[32,33] name[33,34] :[34,35] name[35,36] ;[36,37] name[37,38] =[38,39] ([39,40] name[40,41] =[41,42] num[42,43] )[43,44] ?[44,45] ([45,46] name[46,47] ||[47,49] name[49,50] )[50,51] ?[51,52] name[52,53] :[53,54] name[54,55] :[55,56] name[56,57] ;[57,58] name[58,59] =[59,60] name[60,61] ||[61,63] name[63,64] ?[64,65] name[65,66] ?[66,67] name[67,68] :[68,69] name[69,70] :[70,71] name[71,72] ;[72,73] name[73,74] =[74,75] name[75,76] ?[76,77] name[77,78] :[78,79] name[79,80] ||[80,82] name[82,83] ?[83,84] name[84,85] :[85,86] name[86,87] ;[87,88] name[88,89] =[89,90] name[90,91] ?[91,92] name[92,93] ?[93,94] name[94,95] :[95,96] name[96,97] :[97,98] name[98,99] end=99
```

## parses: tree

```
Program[0,99] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,11]
        test: Identifier[2,3] name="a"
        consequent: ConditionalExpression[4,9]
          test: Identifier[4,5] name="b"
          consequent: Identifier[6,7] name="c"
          alternate: Identifier[8,9] name="d"
        alternate: Identifier[10,11] name="d"
  body[1]: ExpressionStatement[12,24]
    expression: AssignmentExpression[12,23] operator="="
      left: Identifier[12,13] name="x"
      right: ConditionalExpression[14,23]
        test: Identifier[14,15] name="a"
        consequent: Identifier[16,17] name="b"
        alternate: ConditionalExpression[18,23]
          test: Identifier[18,19] name="c"
          consequent: Identifier[20,21] name="b"
          alternate: Identifier[22,23] name="d"
  body[2]: ExpressionStatement[24,37]
    expression: AssignmentExpression[24,36] operator="="
      left: Identifier[24,25] name="x"
      right: ConditionalExpression[26,36]
        test: Identifier[26,27] name="a"
        consequent: ConditionalExpression[28,34]
          test: UnaryExpression[28,30] prefix operator="!"
            argument: Identifier[29,30] name="b"
          consequent: Identifier[31,32] name="c"
          alternate: Identifier[33,34] name="d"
        alternate: Identifier[35,36] name="c"
  body[3]: ExpressionStatement[37,58]
    expression: AssignmentExpression[37,57] operator="="
      left: Identifier[37,38] name="x"
      right: ConditionalExpression[39,57]
        test: AssignmentExpression[40,43] operator="="
          left: Identifier[40,41] name="a"
          right: Literal[42,43] value=1 raw="1"
        consequent: ConditionalExpression[45,55]
          test: LogicalExpression[46,50] operator="||"
            left: Identifier[46,47] name="b"
            right: Identifier[49,50] name="e"
          consequent: Identifier[52,53] name="c"
          alternate: Identifier[54,55] name="d"
        alternate: Identifier[56,57] name="d"
  body[4]: ExpressionStatement[58,73]
    expression: AssignmentExpression[58,72] operator="="
      left: Identifier[58,59] name="x"
      right: ConditionalExpression[60,72]
        test: LogicalExpression[60,64] operator="||"
          left: Identifier[60,61] name="a"
          right: Identifier[63,64] name="f"
        consequent: ConditionalExpression[65,70]
          test: Identifier[65,66] name="b"
          consequent: Identifier[67,68] name="c"
          alternate: Identifier[69,70] name="d"
        alternate: Identifier[71,72] name="d"
  body[5]: ExpressionStatement[73,88]
    expression: AssignmentExpression[73,87] operator="="
      left: Identifier[73,74] name="x"
      right: ConditionalExpression[75,87]
        test: Identifier[75,76] name="a"
        consequent: Identifier[77,78] name="b"
        alternate: ConditionalExpression[79,87]
          test: LogicalExpression[79,83] operator="||"
            left: Identifier[79,80] name="c"
            right: Identifier[82,83] name="e"
          consequent: Identifier[84,85] name="b"
          alternate: Identifier[86,87] name="d"
  body[6]: ExpressionStatement[88,99]
    expression: AssignmentExpression[88,99] operator="="
      left: Identifier[88,89] name="x"
      right: ConditionalExpression[90,99]
        test: Identifier[90,91] name="a"
        consequent: ConditionalExpression[92,97]
          test: Identifier[92,93] name="b"
          consequent: Identifier[94,95] name="c"
          alternate: Identifier[96,97] name="d"
        alternate: Identifier[98,99] name="e"
```

## prints {"mode":"beautify"}: code

```
x = a ? b ? c : d : d;
x = a ? b : c ? b : d;
x = a ? !b ? c : d : c;
x = (a = 1) ? b || e ? c : d : d;
x = a || f ? b ? c : d : d;
x = a ? b : c || e ? b : d;
x = a ? b ? c : d : e;
```

## prints {"mode":"minify"}: code

```
x=a?b?c:d:d;x=a?b:c?b:d;x=a?!b?c:d:c;x=(a=1)?b||e?c:d:d;x=a||f?b?c:d:d;x=a?b:c||e?b:d;x=a?b?c:d:e;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=a&&b?c:d,x=a||c?b:d,x=a?b?d:c:c,x=(a=1,b||e?c:d),x=(a||f)&&b?c:d,x=a||c||e?b:d,x=a?b?c:d:e;
```

## prints {"mode":"copy"}: code

```
x=a?b?c:d:d;x=a?b:c?b:d;x=a?!b?c:d:c;x=(a=1)?(b||e)?c:d:d;x=a||f?b?c:d:d;x=a?b:c||e?b:d;x=a?b?c:d:e
```
