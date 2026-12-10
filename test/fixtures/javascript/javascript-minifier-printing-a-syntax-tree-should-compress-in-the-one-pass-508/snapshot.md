## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] name[3,4] instanceof[5,15] name[16,17] )[17,18] ==/!=/===/!==[18,21] true[21,25] ;[25,26] name[26,27] =[27,28] !/~[28,29] name[29,30] ==/!=/===/!==[30,33] !/~[33,34] num[34,35] ;[35,36] name[36,37] =[37,38] true[38,42] ==/!=/===/!==[42,45] ([45,46] name[46,47] in[48,50] name[51,52] )[52,53] ;[53,54] name[54,55] =[55,56] name[56,57] ==/!=/===/!==[57,60] true[60,64] ;[64,65] name[65,66] =[66,67] ([67,68] name[68,69] </>/<=/>=[69,70] name[70,71] )[71,72] ==/!=/===/!==[72,74] true[74,78] ;[78,79] name[79,80] =[80,81] delete[81,87] name[88,89] ==/!=/===/!==[89,91] false[91,96] ;[96,97] while[97,102] ([102,103] name[103,104] &&[104,106] !/~[106,107] num[107,108] )[108,109] name[109,110] ([110,111] )[111,112] ;[112,113] name[113,114] =[114,115] !/~[115,116] ([116,117] name[117,118] ([118,119] )[119,120] &&[120,122] true[122,126] )[126,127] ;[127,128] name[128,129] =[129,130] !/~[130,131] ([131,132] name[132,133] </>/<=/>=[133,134] name[134,135] &&[135,137] !/~[137,138] num[138,139] )[139,140] ;[140,141] if[141,143] ([143,144] name[144,145] ??[145,147] true[147,151] )[151,152] name[152,153] ([153,154] )[154,155] ;[155,156] name[156,157] =[157,158] name[158,159] &&[159,161] true[161,165] ;[165,166] if[166,168] ([168,169] name[169,170] &&[170,172] name[172,173] ([173,174] )[174,175] )[175,176] name[176,177] ([177,178] )[178,179] end=179
```

## parses: tree

```
Program[0,179] sourceType="script"
  body[0]: ExpressionStatement[0,26]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,25] operator="==="
        left: BinaryExpression[3,17] operator="instanceof"
          left: Identifier[3,4] name="a"
          right: Identifier[16,17] name="b"
        right: Literal[21,25] value=true raw="true"
  body[1]: ExpressionStatement[26,36]
    expression: AssignmentExpression[26,35] operator="="
      left: Identifier[26,27] name="x"
      right: BinaryExpression[28,35] operator="==="
        left: UnaryExpression[28,30] prefix operator="!"
          argument: Identifier[29,30] name="a"
        right: UnaryExpression[33,35] prefix operator="!"
          argument: Literal[34,35] value=1 raw="1"
  body[2]: ExpressionStatement[36,54]
    expression: AssignmentExpression[36,53] operator="="
      left: Identifier[36,37] name="x"
      right: BinaryExpression[38,53] operator="==="
        left: Literal[38,42] value=true raw="true"
        right: BinaryExpression[46,52] operator="in"
          left: Identifier[46,47] name="a"
          right: Identifier[51,52] name="b"
  body[3]: ExpressionStatement[54,65]
    expression: AssignmentExpression[54,64] operator="="
      left: Identifier[54,55] name="x"
      right: BinaryExpression[56,64] operator="==="
        left: Identifier[56,57] name="y"
        right: Literal[60,64] value=true raw="true"
  body[4]: ExpressionStatement[65,79]
    expression: AssignmentExpression[65,78] operator="="
      left: Identifier[65,66] name="x"
      right: BinaryExpression[67,78] operator="!="
        left: BinaryExpression[68,71] operator="<"
          left: Identifier[68,69] name="a"
          right: Identifier[70,71] name="b"
        right: Literal[74,78] value=true raw="true"
  body[5]: ExpressionStatement[79,97]
    expression: AssignmentExpression[79,96] operator="="
      left: Identifier[79,80] name="x"
      right: BinaryExpression[81,96] operator="=="
        left: UnaryExpression[81,89] prefix operator="delete"
          argument: Identifier[88,89] name="y"
        right: Literal[91,96] value=false raw="false"
  body[6]: WhileStatement[97,113]
    test: LogicalExpression[103,108] operator="&&"
      left: Identifier[103,104] name="x"
      right: UnaryExpression[106,108] prefix operator="!"
        argument: Literal[107,108] value=0 raw="0"
    body: ExpressionStatement[109,113]
      expression: CallExpression[109,112]
        callee: Identifier[109,110] name="f"
  body[7]: ExpressionStatement[113,128]
    expression: AssignmentExpression[113,127] operator="="
      left: Identifier[113,114] name="x"
      right: UnaryExpression[115,127] prefix operator="!"
        argument: LogicalExpression[117,126] operator="&&"
          left: CallExpression[117,120]
            callee: Identifier[117,118] name="y"
          right: Literal[122,126] value=true raw="true"
  body[8]: ExpressionStatement[128,141]
    expression: AssignmentExpression[128,140] operator="="
      left: Identifier[128,129] name="x"
      right: UnaryExpression[130,140] prefix operator="!"
        argument: LogicalExpression[132,139] operator="&&"
          left: BinaryExpression[132,135] operator="<"
            left: Identifier[132,133] name="a"
            right: Identifier[134,135] name="b"
          right: UnaryExpression[137,139] prefix operator="!"
            argument: Literal[138,139] value=0 raw="0"
  body[9]: IfStatement[141,156]
    test: LogicalExpression[144,151] operator="??"
      left: Identifier[144,145] name="a"
      right: Literal[147,151] value=true raw="true"
    consequent: ExpressionStatement[152,156]
      expression: CallExpression[152,155]
        callee: Identifier[152,153] name="b"
  body[10]: ExpressionStatement[156,166]
    expression: AssignmentExpression[156,165] operator="="
      left: Identifier[156,157] name="x"
      right: LogicalExpression[158,165] operator="&&"
        left: Identifier[158,159] name="a"
        right: Literal[161,165] value=true raw="true"
  body[11]: IfStatement[166,179]
    test: LogicalExpression[169,175] operator="&&"
      left: Identifier[169,170] name="a"
      right: CallExpression[172,175]
        callee: Identifier[172,173] name="b"
    consequent: ExpressionStatement[176,179]
      expression: CallExpression[176,179]
        callee: Identifier[176,177] name="c"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:81)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=a instanceof b,x=!!a,x=a in b,x=y===!0,x=!(a<b),x=!delete y;for(;x;)f();x=!y(),x=!(a<b);if(a??!0)b();x=a&&!0,a&&b()&&c();
```
