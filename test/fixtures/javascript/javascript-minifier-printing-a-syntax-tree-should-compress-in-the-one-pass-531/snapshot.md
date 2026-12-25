## tokenizes: tokens

```
!/~[0,1] name[1,2] &&[2,4] name[4,5] ([5,6] )[6,7] ;[7,8] !/~[8,9] name[9,10] ||[10,12] name[12,13] ([13,14] )[14,15] ;[15,16] !/~[16,17] ([17,18] name[18,19] </>/<=/>=[19,20] name[20,21] )[21,22] &&[22,24] name[24,25] ([25,26] )[26,27] ;[27,28] !/~[28,29] ([29,30] name[30,31] ??[31,33] name[33,34] )[34,35] &&[35,37] name[37,38] ([38,39] )[39,40] ;[40,41] !/~[41,42] name[42,43] ||[43,45] name[45,46] ||[46,48] name[48,49] ([49,50] )[50,51] ;[51,52] !/~[52,53] ([53,54] name[54,55] ,[55,56] name[56,57] )[57,58] &&[58,60] name[60,61] ([61,62] )[62,63] ;[63,64] name[64,65] =[65,66] !/~[66,67] name[67,68] &&[68,70] name[70,71] ([71,72] )[72,73] end=73
```

## parses: tree

```
Program[0,73] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: LogicalExpression[0,7] operator="&&"
      left: UnaryExpression[0,2] prefix operator="!"
        argument: Identifier[1,2] name="a"
      right: CallExpression[4,7]
        callee: Identifier[4,5] name="b"
  body[1]: ExpressionStatement[8,16]
    expression: LogicalExpression[8,15] operator="||"
      left: UnaryExpression[8,10] prefix operator="!"
        argument: Identifier[9,10] name="a"
      right: CallExpression[12,15]
        callee: Identifier[12,13] name="b"
  body[2]: ExpressionStatement[16,28]
    expression: LogicalExpression[16,27] operator="&&"
      left: UnaryExpression[16,22] prefix operator="!"
        argument: BinaryExpression[18,21] operator="<"
          left: Identifier[18,19] name="a"
          right: Identifier[20,21] name="b"
      right: CallExpression[24,27]
        callee: Identifier[24,25] name="c"
  body[3]: ExpressionStatement[28,41]
    expression: LogicalExpression[28,40] operator="&&"
      left: UnaryExpression[28,35] prefix operator="!"
        argument: LogicalExpression[30,34] operator="??"
          left: Identifier[30,31] name="a"
          right: Identifier[33,34] name="b"
      right: CallExpression[37,40]
        callee: Identifier[37,38] name="c"
  body[4]: ExpressionStatement[41,52]
    expression: LogicalExpression[41,51] operator="||"
      left: LogicalExpression[41,46] operator="||"
        left: UnaryExpression[41,43] prefix operator="!"
          argument: Identifier[42,43] name="a"
        right: Identifier[45,46] name="b"
      right: CallExpression[48,51]
        callee: Identifier[48,49] name="c"
  body[5]: ExpressionStatement[52,64]
    expression: LogicalExpression[52,63] operator="&&"
      left: UnaryExpression[52,58] prefix operator="!"
        argument: SequenceExpression[54,57]
          expressions[0]: Identifier[54,55] name="a"
          expressions[1]: Identifier[56,57] name="b"
      right: CallExpression[60,63]
        callee: Identifier[60,61] name="c"
  body[6]: ExpressionStatement[64,73]
    expression: AssignmentExpression[64,73] operator="="
      left: Identifier[64,65] name="x"
      right: LogicalExpression[66,73] operator="&&"
        left: UnaryExpression[66,68] prefix operator="!"
          argument: Identifier[67,68] name="a"
        right: CallExpression[70,73]
          callee: Identifier[70,71] name="b"
```

## prints {"mode":"beautify"}: code

```
!a && b();
!a || b();
!(a < b) && c();
!(a ?? b) && c();
!a || b || c();
!(a, b) && c();
x = !a && b();
```

## prints {"mode":"minify"}: code

```
!a&&b();!a||b();!(a<b)&&c();!(a??b)&&c();!a||b||c();!(a,b)&&c();x=!a&&b();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a||b(),a&&b(),a<b||c(),(a??b)||c(),!a||b||c(),!(a,b)&&c(),x=!a&&b();
```

## prints {"mode":"copy"}: code

```
!a&&b();!a||b();!(a<b)&&c();!(a??b)&&c();!a||b||c();!(a,b)&&c();x=!a&&b()
```
