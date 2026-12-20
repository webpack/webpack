## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] name[3,4] &[4,5] num[5,6] )[6,7] ==/!=/===/!==[7,9] num[9,10] )[10,11] ;[11,12] name[12,13] ([13,14] num[14,15] ==/!=/===/!==[15,18] ([18,19] name[19,20] &[20,21] num[21,22] )[22,23] )[23,24] ;[24,25] name[25,26] ([26,27] ([27,28] name[28,29] &[29,30] num[30,31] )[31,32] ==/!=/===/!==[32,34] num[34,35] )[35,36] ;[36,37] ([37,38] name[38,39] &[39,40] num[40,41] )[41,42] ==/!=/===/!==[42,44] num[44,45] ,[45,46] name[46,47] ([47,48] )[48,49] ;[49,50] name[50,51] =[51,52] num[52,53] +/-[53,54] ([54,55] ([55,56] name[56,57] &[57,58] num[58,59] )[59,60] ==/!=/===/!==[60,62] num[62,63] )[63,64] ;[64,65] name[65,66] =[66,67] [[67,68] ([68,69] name[69,70] ^[70,71] num[71,72] )[72,73] ==/!=/===/!==[73,75] num[75,76] ][76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: CallExpression[0,11]
      callee: Identifier[0,1] name="f"
      arguments: BinaryExpression[2,10] operator="=="
        left: BinaryExpression[3,6] operator="&"
          left: Identifier[3,4] name="a"
          right: Literal[5,6] value=2 raw="2"
        right: Literal[9,10] value=0 raw="0"
  body[1]: ExpressionStatement[12,25]
    expression: CallExpression[12,24]
      callee: Identifier[12,13] name="f"
      arguments: BinaryExpression[14,23] operator="==="
        left: Literal[14,15] value=0 raw="0"
        right: BinaryExpression[19,22] operator="&"
          left: Identifier[19,20] name="a"
          right: Literal[21,22] value=4 raw="4"
  body[2]: ExpressionStatement[25,37]
    expression: CallExpression[25,36]
      callee: Identifier[25,26] name="f"
      arguments: BinaryExpression[27,35] operator="!="
        left: BinaryExpression[28,31] operator="&"
          left: Identifier[28,29] name="a"
          right: Literal[30,31] value=4 raw="4"
        right: Literal[34,35] value=0 raw="0"
  body[3]: ExpressionStatement[37,50]
    expression: SequenceExpression[37,49]
      expressions[0]: BinaryExpression[37,45] operator="=="
        left: BinaryExpression[38,41] operator="&"
          left: Identifier[38,39] name="a"
          right: Literal[40,41] value=2 raw="2"
        right: Literal[44,45] value=0 raw="0"
      expressions[1]: CallExpression[46,49]
        callee: Identifier[46,47] name="g"
  body[4]: ExpressionStatement[50,65]
    expression: AssignmentExpression[50,64] operator="="
      left: Identifier[50,51] name="x"
      right: BinaryExpression[52,64] operator="+"
        left: Literal[52,53] value=2 raw="2"
        right: BinaryExpression[55,63] operator="=="
          left: BinaryExpression[56,59] operator="&"
            left: Identifier[56,57] name="a"
            right: Literal[58,59] value=2 raw="2"
          right: Literal[62,63] value=0 raw="0"
  body[5]: ExpressionStatement[65,77]
    expression: AssignmentExpression[65,77] operator="="
      left: Identifier[65,66] name="x"
      right: ArrayExpression[67,77]
        elements: BinaryExpression[68,76] operator="=="
          left: BinaryExpression[69,72] operator="^"
            left: Identifier[69,70] name="a"
            right: Literal[71,72] value=2 raw="2"
          right: Literal[75,76] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
f((a & 2) == 0);
f(0 === (a & 4));
f((a & 4) != 0);
(a & 2) == 0, g();
x = 2 + ((a & 2) == 0);
x = [(a ^ 2) == 0];
```

## prints {"mode":"minify"}: code

```
f((a&2)==0);f(0===(a&4));f((a&4)!=0);(a&2)==0,g();x=2+((a&2)==0);x=[(a^2)==0];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(!(a&2)),f(!(a&4)),f(!!(a&4)),a&2,g(),x=2+((a&2)==0),x=[!(a^2)];
```

## prints {"mode":"copy"}: code

```
f((a&2)==0);f(0===(a&4));f((a&4)!=0);(a&2)==0,g();x=2+((a&2)==0);x=[(a^2)==0]
```
