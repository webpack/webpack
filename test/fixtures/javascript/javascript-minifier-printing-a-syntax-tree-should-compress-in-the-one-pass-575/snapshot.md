## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] ?[3,4] !/~[4,5] num[5,6] :[6,7] ([7,8] name[8,9] ([9,10] )[10,11] ,[11,12] !/~[12,13] num[13,14] )[14,15] ;[15,16] name[16,17] =[17,18] name[18,19] ?[19,20] ([20,21] name[21,22] ([22,23] )[23,24] ,[24,25] name[25,26] )[26,27] :[27,28] !/~[28,29] num[29,30] ;[30,31] name[31,32] =[32,33] ([33,34] name[34,35] =[35,36] name[36,37] ==/!=/===/!==[37,40] name[40,41] )[41,42] ?[42,43] !/~[43,44] num[44,45] :[45,46] name[46,47] ;[47,48] name[48,49] =[49,50] ([50,51] name[51,52] =[52,53] name[53,54] ==/!=/===/!==[54,57] name[57,58] )[58,59] ?[59,60] name[60,61] :[61,62] !/~[62,63] num[63,64] ;[64,65] name[65,66] =[66,67] ([67,68] name[68,69] ?[69,70] name[70,71] :[71,72] name[72,73] )[73,74] ?[74,75] !/~[75,76] num[76,77] :[77,78] name[78,79] ;[79,80] name[80,81] =[81,82] ([82,83] name[83,84] ,[84,85] name[85,86] )[86,87] ?[87,88] !/~[88,89] num[89,90] :[90,91] ([91,92] name[92,93] ,[93,94] name[94,95] )[95,96] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[2,15]
        test: Identifier[2,3] name="f"
        consequent: UnaryExpression[4,6] prefix operator="!"
          argument: Literal[5,6] value=1 raw="1"
        alternate: SequenceExpression[8,14]
          expressions[0]: CallExpression[8,11]
            callee: Identifier[8,9] name="g"
          expressions[1]: UnaryExpression[12,14] prefix operator="!"
            argument: Literal[13,14] value=0 raw="0"
  body[1]: ExpressionStatement[16,31]
    expression: AssignmentExpression[16,30] operator="="
      left: Identifier[16,17] name="x"
      right: ConditionalExpression[18,30]
        test: Identifier[18,19] name="f"
        consequent: SequenceExpression[21,26]
          expressions[0]: CallExpression[21,24]
            callee: Identifier[21,22] name="g"
          expressions[1]: Identifier[25,26] name="v"
        alternate: UnaryExpression[28,30] prefix operator="!"
          argument: Literal[29,30] value=0 raw="0"
  body[2]: ExpressionStatement[31,48]
    expression: AssignmentExpression[31,47] operator="="
      left: Identifier[31,32] name="x"
      right: ConditionalExpression[33,47]
        test: AssignmentExpression[34,41] operator="="
          left: Identifier[34,35] name="f"
          right: BinaryExpression[36,41] operator="==="
            left: Identifier[36,37] name="a"
            right: Identifier[40,41] name="b"
        consequent: UnaryExpression[43,45] prefix operator="!"
          argument: Literal[44,45] value=1 raw="1"
        alternate: Identifier[46,47] name="v"
  body[3]: ExpressionStatement[48,65]
    expression: AssignmentExpression[48,64] operator="="
      left: Identifier[48,49] name="x"
      right: ConditionalExpression[50,64]
        test: AssignmentExpression[51,58] operator="="
          left: Identifier[51,52] name="f"
          right: BinaryExpression[53,58] operator="==="
            left: Identifier[53,54] name="a"
            right: Identifier[57,58] name="b"
        consequent: Identifier[60,61] name="v"
        alternate: UnaryExpression[62,64] prefix operator="!"
          argument: Literal[63,64] value=0 raw="0"
  body[4]: ExpressionStatement[65,80]
    expression: AssignmentExpression[65,79] operator="="
      left: Identifier[65,66] name="x"
      right: ConditionalExpression[67,79]
        test: ConditionalExpression[68,73]
          test: Identifier[68,69] name="f"
          consequent: Identifier[70,71] name="l"
          alternate: Identifier[72,73] name="r"
        consequent: UnaryExpression[75,77] prefix operator="!"
          argument: Literal[76,77] value=1 raw="1"
        alternate: Identifier[78,79] name="v"
  body[5]: ExpressionStatement[80,96]
    expression: AssignmentExpression[80,96] operator="="
      left: Identifier[80,81] name="x"
      right: ConditionalExpression[82,96]
        test: SequenceExpression[83,86]
          expressions[0]: Identifier[83,84] name="a"
          expressions[1]: Identifier[85,86] name="b"
        consequent: UnaryExpression[88,90] prefix operator="!"
          argument: Literal[89,90] value=1 raw="1"
        alternate: SequenceExpression[92,95]
          expressions[0]: Identifier[92,93] name="c"
          expressions[1]: Identifier[94,95] name="d"
```

## prints {"mode":"beautify"}: code

```
x = f ? !1 : (g(), !0);
x = f ? (g(), v) : !0;
x = (f = a === b) ? !1 : v;
x = (f = a === b) ? v : !0;
x = (f ? l : r) ? !1 : v;
x = (a, b) ? !1 : (c, d);
```

## prints {"mode":"minify"}: code

```
x=f?!1:(g(),!0);x=f?(g(),v):!0;x=(f=a===b)?!1:v;x=(f=a===b)?v:!0;x=(f?l:r)?!1:v;x=(a,b)?!1:(c,d);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=!f&&(g(),!0),x=!f||(g(),v),x=!(f=a===b)&&v,x=!(f=a===b)||v,x=!(f?l:r)&&v,x=!(a,b)&&(c,d);
```

## prints {"mode":"copy"}: code

```
x=f?!1:(g(),!0);x=f?(g(),v):!0;x=(f=a===b)?!1:v;x=(f=a===b)?v:!0;x=(f?l:r)?!1:v;x=(a,b)?!1:(c,d)
```
