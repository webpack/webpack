## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] !/~[3,4] ([4,5] name[5,6] &&[6,8] name[8,9] )[9,10] ;[10,11] name[11,12] =[12,13] !/~[13,14] !/~[14,15] ([15,16] !/~[16,17] name[17,18] &&[18,20] name[20,21] +/-[21,22] name[22,23] )[23,24] ;[24,25] name[25,26] =[26,27] !/~[27,28] !/~[28,29] ([29,30] !/~[30,31] name[31,32] &&[32,34] !/~[34,35] name[35,36] &&[36,38] name[38,39] )[39,40] ;[40,41] name[41,42] =[42,43] !/~[43,44] !/~[44,45] ([45,46] !/~[46,47] name[47,48] &&[48,50] name[50,51] )[51,52] .[52,53] name[53,54] ;[54,55] if[55,57] ([57,58] !/~[58,59] !/~[59,60] ([60,61] !/~[61,62] name[62,63] &&[63,65] name[65,66] )[66,67] )[67,68] name[68,69] ([69,70] )[70,71] ;[71,72] !/~[72,73] !/~[73,74] ([74,75] !/~[75,76] name[76,77] &&[77,79] name[79,80] )[80,81] ;[81,82] name[82,83] =[83,84] !/~[84,85] ([85,86] !/~[86,87] name[87,88] &&[88,90] name[90,91] )[91,92] ;[92,93] name[93,94] =[94,95] +/-[95,96] ([96,97] num[97,98] &&[98,100] +/-[100,101] name[101,102] )[102,103] end=103
```

## parses: tree

```
Program[0,103] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="a"
      right: UnaryExpression[2,10] prefix operator="!"
        argument: UnaryExpression[3,10] prefix operator="!"
          argument: LogicalExpression[5,9] operator="&&"
            left: Identifier[5,6] name="b"
            right: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[11,25]
    expression: AssignmentExpression[11,24] operator="="
      left: Identifier[11,12] name="a"
      right: UnaryExpression[13,24] prefix operator="!"
        argument: UnaryExpression[14,24] prefix operator="!"
          argument: LogicalExpression[16,23] operator="&&"
            left: UnaryExpression[16,18] prefix operator="!"
              argument: Identifier[17,18] name="b"
            right: BinaryExpression[20,23] operator="+"
              left: Identifier[20,21] name="c"
              right: Identifier[22,23] name="d"
  body[2]: ExpressionStatement[25,41]
    expression: AssignmentExpression[25,40] operator="="
      left: Identifier[25,26] name="a"
      right: UnaryExpression[27,40] prefix operator="!"
        argument: UnaryExpression[28,40] prefix operator="!"
          argument: LogicalExpression[30,39] operator="&&"
            left: LogicalExpression[30,36] operator="&&"
              left: UnaryExpression[30,32] prefix operator="!"
                argument: Identifier[31,32] name="b"
              right: UnaryExpression[34,36] prefix operator="!"
                argument: Identifier[35,36] name="c"
            right: Identifier[38,39] name="d"
  body[3]: ExpressionStatement[41,55]
    expression: AssignmentExpression[41,54] operator="="
      left: Identifier[41,42] name="x"
      right: UnaryExpression[43,54] prefix operator="!"
        argument: UnaryExpression[44,54] prefix operator="!"
          argument: MemberExpression[45,54]
            object: LogicalExpression[46,51] operator="&&"
              left: UnaryExpression[46,48] prefix operator="!"
                argument: Identifier[47,48] name="b"
              right: Identifier[50,51] name="c"
            property: Identifier[53,54] name="y"
  body[4]: IfStatement[55,72]
    test: UnaryExpression[58,67] prefix operator="!"
      argument: UnaryExpression[59,67] prefix operator="!"
        argument: LogicalExpression[61,66] operator="&&"
          left: UnaryExpression[61,63] prefix operator="!"
            argument: Identifier[62,63] name="b"
          right: Identifier[65,66] name="c"
    consequent: ExpressionStatement[68,72]
      expression: CallExpression[68,71]
        callee: Identifier[68,69] name="f"
  body[5]: ExpressionStatement[72,82]
    expression: UnaryExpression[72,81] prefix operator="!"
      argument: UnaryExpression[73,81] prefix operator="!"
        argument: LogicalExpression[75,80] operator="&&"
          left: UnaryExpression[75,77] prefix operator="!"
            argument: Identifier[76,77] name="b"
          right: Identifier[79,80] name="c"
  body[6]: ExpressionStatement[82,93]
    expression: AssignmentExpression[82,92] operator="="
      left: Identifier[82,83] name="a"
      right: UnaryExpression[84,92] prefix operator="!"
        argument: LogicalExpression[86,91] operator="&&"
          left: UnaryExpression[86,88] prefix operator="!"
            argument: Identifier[87,88] name="b"
          right: Identifier[90,91] name="c"
  body[7]: ExpressionStatement[93,103]
    expression: AssignmentExpression[93,103] operator="="
      left: Identifier[93,94] name="a"
      right: UnaryExpression[95,103] prefix operator="-"
        argument: LogicalExpression[97,102] operator="&&"
          left: Literal[97,98] value=1 raw="1"
          right: UnaryExpression[100,102] prefix operator="-"
            argument: Identifier[101,102] name="b"
```

## prints {"mode":"beautify"}: code

```
a = !!(b && c);
a = !!(!b && c + d);
a = !!(!b && !c && d);
x = !!(!b && c).y;
if (!!(!b && c)) f();
!!(!b && c);
a = !(!b && c);
a = -(1 && -b);
```

## prints {"mode":"minify"}: code

```
a=!!(b&&c);a=!!(!b&&c+d);a=!!(!b&&!c&&d);x=!!(!b&&c).y;if(!!(!b&&c))f();!!(!b&&c);a=!(!b&&c);a=-(1&&-b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a=!!(b&&c),a=!!(!b&&c+d),a=!!(!b&&!c&&d),x=!!(!b&&c).y,b||!c||f(),b||c,a=!(!b&&c),a=- -b;
```

## prints {"mode":"copy"}: code

```
a=!!(b&&c);a=!!(!b&&c+d);a=!!(!b&&!c&&d);x=!!(!b&&c).y;if(!!(!b&&c))f();!!(!b&&c);a=!(!b&&c);a=-(1&&-b)
```
