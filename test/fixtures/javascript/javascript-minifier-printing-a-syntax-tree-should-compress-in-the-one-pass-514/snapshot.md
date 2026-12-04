## tokenizes: tokens

```
name[0,1] =[1,2] !/~[2,3] !/~[3,4] delete[4,10] name[11,12] ;[12,13] name[13,14] =[14,15] !/~[15,16] !/~[16,17] ([17,18] name[18,19] ==/!=/===/!==[19,21] name[21,22] )[22,23] ;[23,24] name[24,25] =[25,26] !/~[26,27] !/~[27,28] ([28,29] name[29,30] ==/!=/===/!==[30,32] name[32,33] )[33,34] +/-[34,35] num[35,36] ;[36,37] name[37,38] =[38,39] !/~[39,40] !/~[40,41] !/~[41,42] ([42,43] name[43,44] </>/<=/>=[44,45] name[45,46] )[46,47] ;[47,48] if[48,50] ([50,51] !/~[51,52] !/~[52,53] !/~[53,54] ([54,55] name[55,56] </>/<=/>=[56,57] name[57,58] )[58,59] )[59,60] name[60,61] ([61,62] )[62,63] ;[63,64] name[64,65] =[65,66] !/~[66,67] !/~[67,68] !/~[68,69] name[69,70] ;[70,71] !/~[71,72] !/~[72,73] ([73,74] function[74,82] ([82,83] )[83,84] {[84,85] name[85,86] ([86,87] )[87,88] }[88,89] ([89,90] )[90,91] ==/!=/===/!==[91,93] name[93,94] )[94,95] ;[95,96] !/~[96,97] ([97,98] function[98,106] ([106,107] )[107,108] {[108,109] name[109,110] ([110,111] )[111,112] }[112,113] ([113,114] )[114,115] ==/!=/===/!==[115,117] name[117,118] )[118,119] ;[119,120] name[120,121] [[121,122] string[122,125|123,124]="0" ][125,126] ;[126,127] name[127,128] [[128,129] string[129,135|130,134]="-123" ][135,136] ;[136,137] name[137,138] [[138,139] string[139,143|140,142]="-0" ][143,144] ;[144,145] name[145,146] [[146,147] string[147,151|148,150]="01" ][151,152] ;[152,153] name[153,154] ?.[154,156] [[156,157] string[157,160|158,159]="5" ][160,161] ;[161,162] class[162,167] name[168,169] {[169,170] name[170,176] {[176,177] }[177,178] ;[178,179] name[179,182] }[182,183] class[183,188] name[189,190] {[190,191] name[191,197] {[197,198] num[198,201] }[201,202] }[202,203] class[203,208] name[209,210] {[210,211] name[211,217] {[217,218] name[218,219] ([219,220] )[220,221] }[221,222] }[222,223] end=223
```

## parses: tree

```
Program[0,223] sourceType="script"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="a"
      right: UnaryExpression[2,12] prefix operator="!"
        argument: UnaryExpression[3,12] prefix operator="!"
          argument: UnaryExpression[4,12] prefix operator="delete"
            argument: Identifier[11,12] name="b"
  body[1]: ExpressionStatement[13,24]
    expression: AssignmentExpression[13,23] operator="="
      left: Identifier[13,14] name="a"
      right: UnaryExpression[15,23] prefix operator="!"
        argument: UnaryExpression[16,23] prefix operator="!"
          argument: BinaryExpression[18,22] operator="=="
            left: Identifier[18,19] name="b"
            right: Identifier[21,22] name="c"
  body[2]: ExpressionStatement[24,37]
    expression: AssignmentExpression[24,36] operator="="
      left: Identifier[24,25] name="a"
      right: BinaryExpression[26,36] operator="+"
        left: UnaryExpression[26,34] prefix operator="!"
          argument: UnaryExpression[27,34] prefix operator="!"
            argument: BinaryExpression[29,33] operator="=="
              left: Identifier[29,30] name="b"
              right: Identifier[32,33] name="c"
        right: Literal[35,36] value=1 raw="1"
  body[3]: ExpressionStatement[37,48]
    expression: AssignmentExpression[37,47] operator="="
      left: Identifier[37,38] name="a"
      right: UnaryExpression[39,47] prefix operator="!"
        argument: UnaryExpression[40,47] prefix operator="!"
          argument: UnaryExpression[41,47] prefix operator="!"
            argument: BinaryExpression[43,46] operator="<"
              left: Identifier[43,44] name="b"
              right: Identifier[45,46] name="c"
  body[4]: IfStatement[48,64]
    test: UnaryExpression[51,59] prefix operator="!"
      argument: UnaryExpression[52,59] prefix operator="!"
        argument: UnaryExpression[53,59] prefix operator="!"
          argument: BinaryExpression[55,58] operator="<"
            left: Identifier[55,56] name="b"
            right: Identifier[57,58] name="c"
    consequent: ExpressionStatement[60,64]
      expression: CallExpression[60,63]
        callee: Identifier[60,61] name="d"
  body[5]: ExpressionStatement[64,71]
    expression: AssignmentExpression[64,70] operator="="
      left: Identifier[64,65] name="a"
      right: UnaryExpression[66,70] prefix operator="!"
        argument: UnaryExpression[67,70] prefix operator="!"
          argument: UnaryExpression[68,70] prefix operator="!"
            argument: Identifier[69,70] name="b"
  body[6]: ExpressionStatement[71,96]
    expression: UnaryExpression[71,95] prefix operator="!"
      argument: UnaryExpression[72,95] prefix operator="!"
        argument: BinaryExpression[74,94] operator="=="
          left: CallExpression[74,91]
            callee: FunctionExpression[74,89]
              body: BlockStatement[84,89]
                body: ExpressionStatement[85,88]
                  expression: CallExpression[85,88]
                    callee: Identifier[85,86] name="g"
          right: Identifier[93,94] name="x"
  body[7]: ExpressionStatement[96,120]
    expression: UnaryExpression[96,119] prefix operator="!"
      argument: BinaryExpression[98,118] operator="=="
        left: CallExpression[98,115]
          callee: FunctionExpression[98,113]
            body: BlockStatement[108,113]
              body: ExpressionStatement[109,112]
                expression: CallExpression[109,112]
                  callee: Identifier[109,110] name="g"
        right: Identifier[117,118] name="x"
  body[8]: ExpressionStatement[120,127]
    expression: MemberExpression[120,126] computed
      object: Identifier[120,121] name="x"
      property: Literal[122,125] value="0" raw="\"0\""
  body[9]: ExpressionStatement[127,137]
    expression: MemberExpression[127,136] computed
      object: Identifier[127,128] name="x"
      property: Literal[129,135] value="-123" raw="\"-123\""
  body[10]: ExpressionStatement[137,145]
    expression: MemberExpression[137,144] computed
      object: Identifier[137,138] name="x"
      property: Literal[139,143] value="-0" raw="\"-0\""
  body[11]: ExpressionStatement[145,153]
    expression: MemberExpression[145,152] computed
      object: Identifier[145,146] name="x"
      property: Literal[147,151] value="01" raw="\"01\""
  body[12]: ExpressionStatement[153,162]
    expression: ChainExpression[153,161]
      expression: MemberExpression[153,161] computed optional
        object: Identifier[153,154] name="x"
        property: Literal[157,160] value="5" raw="\"5\""
  body[13]: ClassDeclaration[162,183]
    id: Identifier[168,169] name="P"
    body: ClassBody[169,183]
      body[0]: StaticBlock[170,178]
      body[1]: PropertyDefinition[179,182]
        key: Identifier[179,182] name="foo"
  body[14]: ClassDeclaration[183,203]
    id: Identifier[189,190] name="Q"
    body: ClassBody[190,203]
      body: StaticBlock[191,202]
        body: ExpressionStatement[198,201]
          expression: Literal[198,201] value=123 raw="123"
  body[15]: ClassDeclaration[203,223]
    id: Identifier[209,210] name="R"
    body: ClassBody[210,223]
      body: StaticBlock[211,222]
        body: ExpressionStatement[218,221]
          expression: CallExpression[218,221]
            callee: Identifier[218,219] name="g"
```

## prints {"mode":"minify"}: code

```
throws: Deleting local variable in strict mode (1:4)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a=delete b,a=b==c,a=(b==c)+1,a=!(b<c);if(!(b<c))d();a=!b;(function(){g()})(),x;(function(){g()})(),x;x[0],x[-123],x["-0"],x["01"],x?.[5];class P{foo}class Q{}class R{static{g()}}
```
