## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] [[3,4] num[4,5] ,[5,6] num[6,7] ][7,8] ;[8,9] name[9,10] =[10,11] !/~[11,12] regexp[12,17|13,16]=/foo/ ;[17,18] name[18,19] =[19,20] !/~[20,21] num[21,22] ;[22,23] name[23,24] =[24,25] !/~[25,26] string[26,28|27,27]="" ;[28,29] name[29,30] =[30,31] !/~[31,32] {[32,33] }[33,34] ;[34,35] name[35,36] =[36,37] !/~[37,38] [[38,39] name[39,40] ([40,41] )[41,42] ][42,43] ;[43,44] name[44,45] =[45,46] delete[46,52] ([52,53] num[53,54] /[54,55] num[55,56] )[56,57] ;[57,58] name[58,59] =[59,60] delete[60,66] void[67,71] num[72,73] ;[73,74] name[74,75] =[75,76] delete[76,82] name[83,92] ;[92,93] name[93,94] =[94,95] delete[95,101] name[102,105] ;[105,106] name[106,107] =[107,108] delete[108,114] ([114,115] num[115,116] ,[116,117] name[117,118] )[118,119] ;[119,120] name[120,121] =[121,122] delete[122,128] num[129,130] ;[130,131] name[131,132] =[132,133] delete[133,139] name[140,141] .[141,142] name[142,143] ;[143,144] name[144,145] =[145,146] delete[146,152] ([152,153] name[153,154] )[154,155] ;[155,156] name[156,157] =[157,158] delete[158,164] name[165,166] ?.[166,168] name[168,169] ;[169,170] name[170,171] =[171,172] delete[172,178] name[179,180] ([180,181] )[181,182] ;[182,183] if[183,185] ([185,186] delete[186,192] num[193,194] )[194,195] name[195,196] ([196,197] )[197,198] ;[198,199] var[199,202] name[203,204] ;[204,205] name[205,206] =[206,207] delete[207,213] ([213,214] name[214,215] =[215,216] name[216,219] )[219,220] end=220
```

## parses: tree

```
Program[0,220] sourceType="script"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[2,8] prefix operator="!"
        argument: ArrayExpression[3,8]
          elements[0]: Literal[4,5] value=1 raw="1"
          elements[1]: Literal[6,7] value=2 raw="2"
  body[1]: ExpressionStatement[9,18]
    expression: AssignmentExpression[9,17] operator="="
      left: Identifier[9,10] name="x"
      right: UnaryExpression[11,17] prefix operator="!"
        argument: Literal[12,17] raw="/foo/"
  body[2]: ExpressionStatement[18,23]
    expression: AssignmentExpression[18,22] operator="="
      left: Identifier[18,19] name="x"
      right: UnaryExpression[20,22] prefix operator="!"
        argument: Literal[21,22] value=0 raw="0"
  body[3]: ExpressionStatement[23,29]
    expression: AssignmentExpression[23,28] operator="="
      left: Identifier[23,24] name="x"
      right: UnaryExpression[25,28] prefix operator="!"
        argument: Literal[26,28] raw="\"\""
  body[4]: ExpressionStatement[29,35]
    expression: AssignmentExpression[29,34] operator="="
      left: Identifier[29,30] name="x"
      right: UnaryExpression[31,34] prefix operator="!"
        argument: ObjectExpression[32,34]
  body[5]: ExpressionStatement[35,44]
    expression: AssignmentExpression[35,43] operator="="
      left: Identifier[35,36] name="x"
      right: UnaryExpression[37,43] prefix operator="!"
        argument: ArrayExpression[38,43]
          elements: CallExpression[39,42]
            callee: Identifier[39,40] name="f"
  body[6]: ExpressionStatement[44,58]
    expression: AssignmentExpression[44,57] operator="="
      left: Identifier[44,45] name="x"
      right: UnaryExpression[46,57] prefix operator="delete"
        argument: BinaryExpression[53,56] operator="/"
          left: Literal[53,54] value=1 raw="1"
          right: Literal[55,56] value=0 raw="0"
  body[7]: ExpressionStatement[58,74]
    expression: AssignmentExpression[58,73] operator="="
      left: Identifier[58,59] name="x"
      right: UnaryExpression[60,73] prefix operator="delete"
        argument: UnaryExpression[67,73] prefix operator="void"
          argument: Literal[72,73] value=0 raw="0"
  body[8]: ExpressionStatement[74,93]
    expression: AssignmentExpression[74,92] operator="="
      left: Identifier[74,75] name="x"
      right: UnaryExpression[76,92] prefix operator="delete"
        argument: Identifier[83,92] name="undefined"
  body[9]: ExpressionStatement[93,106]
    expression: AssignmentExpression[93,105] operator="="
      left: Identifier[93,94] name="x"
      right: UnaryExpression[95,105] prefix operator="delete"
        argument: Identifier[102,105] name="NaN"
  body[10]: ExpressionStatement[106,120]
    expression: AssignmentExpression[106,119] operator="="
      left: Identifier[106,107] name="x"
      right: UnaryExpression[108,119] prefix operator="delete"
        argument: SequenceExpression[115,118]
          expressions[0]: Literal[115,116] value=0 raw="0"
          expressions[1]: Identifier[117,118] name="a"
  body[11]: ExpressionStatement[120,131]
    expression: AssignmentExpression[120,130] operator="="
      left: Identifier[120,121] name="x"
      right: UnaryExpression[122,130] prefix operator="delete"
        argument: Literal[129,130] value=1 raw="1"
  body[12]: ExpressionStatement[131,144]
    expression: AssignmentExpression[131,143] operator="="
      left: Identifier[131,132] name="x"
      right: UnaryExpression[133,143] prefix operator="delete"
        argument: MemberExpression[140,143]
          object: Identifier[140,141] name="a"
          property: Identifier[142,143] name="b"
  body[13]: ExpressionStatement[144,156]
    expression: AssignmentExpression[144,155] operator="="
      left: Identifier[144,145] name="x"
      right: UnaryExpression[146,155] prefix operator="delete"
        argument: Identifier[153,154] name="a"
  body[14]: ExpressionStatement[156,170]
    expression: AssignmentExpression[156,169] operator="="
      left: Identifier[156,157] name="x"
      right: UnaryExpression[158,169] prefix operator="delete"
        argument: ChainExpression[165,169]
          expression: MemberExpression[165,169] optional
            object: Identifier[165,166] name="a"
            property: Identifier[168,169] name="b"
  body[15]: ExpressionStatement[170,183]
    expression: AssignmentExpression[170,182] operator="="
      left: Identifier[170,171] name="x"
      right: UnaryExpression[172,182] prefix operator="delete"
        argument: CallExpression[179,182]
          callee: Identifier[179,180] name="f"
  body[16]: IfStatement[183,199]
    test: UnaryExpression[186,194] prefix operator="delete"
      argument: Literal[193,194] value=1 raw="1"
    consequent: ExpressionStatement[195,199]
      expression: CallExpression[195,198]
        callee: Identifier[195,196] name="g"
  body[17]: VariableDeclaration[199,205] kind="var"
    declarations: VariableDeclarator[203,204]
      id: Identifier[203,204] name="b"
  body[18]: ExpressionStatement[205,220]
    expression: AssignmentExpression[205,220] operator="="
      left: Identifier[205,206] name="x"
      right: UnaryExpression[207,220] prefix operator="delete"
        argument: AssignmentExpression[214,219] operator="="
          left: Identifier[214,215] name="b"
          right: Identifier[216,219] name="NaN"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:76)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
x=!1,x=!1,x=!0,x=!0,x=!1,x=![f()],x=!0,x=!0,x=!1,x=!1,x=(a,!0),x=!0,x=delete a.b,x=delete a,x=delete a?.b,x=delete f(),g(),x=!0;
```
