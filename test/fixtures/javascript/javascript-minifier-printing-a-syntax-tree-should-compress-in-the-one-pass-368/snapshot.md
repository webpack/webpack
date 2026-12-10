## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] name[8,9] ([9,10] )[10,11] {[11,12] this[12,16] .[16,17] name[17,18] =[18,19] this[19,23] .[23,24] name[24,25] +/-[25,26] name[26,27] ;[27,28] this[28,32] .[32,33] privateId[33,35|34,35]="p" =[35,36] this[36,40] .[40,41] privateId[41,43|42,43]="p" *[43,44] num[44,45] }[45,46] privateId[46,48|47,48]="p" }[48,49] name[49,50] .[50,51] name[51,52] =[52,53] name[53,54] .[54,55] name[55,56] +/-[56,57] num[57,58] ;[58,59] var[59,62] name[63,64] ;[64,65] name[65,66] .[66,67] name[67,68] =[68,69] name[69,70] .[70,71] name[71,72] +/-[72,73] num[73,74] ;[74,75] function[75,83] name[84,85] ([85,86] name[86,87] ,[87,88] name[88,89] )[89,90] {[90,91] name[91,92] [[92,93] name[93,94] ][94,95] =[95,96] name[96,97] [[97,98] name[98,99] ][99,100] +/-[100,101] num[101,102] ;[102,103] name[103,104] .[104,105] name[105,106] =[106,107] name[107,108] .[108,109] name[109,110] +/-[110,111] num[111,112] ;[112,113] name[113,114] .[114,115] name[115,116] =[116,117] name[117,118] .[118,119] name[119,120] +/-[120,121] num[121,122] ;[122,123] name[123,124] .[124,125] name[125,126] =[126,127] name[127,128] ?.[128,130] name[130,131] +/-[131,132] num[132,133] ;[133,134] with[134,138] ([138,139] name[139,140] )[140,141] name[141,142] .[142,143] name[143,144] =[144,145] name[145,146] .[146,147] name[147,148] +/-[148,149] num[149,150] }[150,151] function[151,159] name[160,161] ([161,162] name[162,163] ,[163,164] name[164,165] )[165,166] {[166,167] name[167,168] .[168,169] name[169,170] .[170,171] name[171,172] =[172,173] name[173,174] .[174,175] name[175,176] .[176,177] name[177,178] +/-[178,179] num[179,180] ;[180,181] ([181,182] {[182,183] name[183,184] }[184,185] =[185,186] name[186,187] +/-[187,188] num[188,189] )[189,190] }[190,191] end=191
```

## parses: tree

```
Program[0,191] sourceType="script"
  body[0]: ClassDeclaration[0,49]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,49]
      body[0]: MethodDefinition[8,46] kind="method"
        key: Identifier[8,9] name="m"
        value: FunctionExpression[9,46]
          body: BlockStatement[11,46]
            body[0]: ExpressionStatement[12,28]
              expression: AssignmentExpression[12,27] operator="="
                left: MemberExpression[12,18]
                  object: ThisExpression[12,16]
                  property: Identifier[17,18] name="x"
                right: BinaryExpression[19,27] operator="+"
                  left: MemberExpression[19,25]
                    object: ThisExpression[19,23]
                    property: Identifier[24,25] name="x"
                  right: Identifier[26,27] name="v"
            body[1]: ExpressionStatement[28,45]
              expression: AssignmentExpression[28,45] operator="="
                left: MemberExpression[28,35]
                  object: ThisExpression[28,32]
                  property: PrivateIdentifier[33,35] name="p"
                right: BinaryExpression[36,45] operator="*"
                  left: MemberExpression[36,43]
                    object: ThisExpression[36,40]
                    property: PrivateIdentifier[41,43] name="p"
                  right: Literal[44,45] value=2 raw="2"
      body[1]: PropertyDefinition[46,48]
        key: PrivateIdentifier[46,48] name="p"
  body[1]: ExpressionStatement[49,59]
    expression: AssignmentExpression[49,58] operator="="
      left: MemberExpression[49,52]
        object: Identifier[49,50] name="o"
        property: Identifier[51,52] name="y"
      right: BinaryExpression[53,58] operator="+"
        left: MemberExpression[53,56]
          object: Identifier[53,54] name="o"
          property: Identifier[55,56] name="y"
        right: Literal[57,58] value=1 raw="1"
  body[2]: VariableDeclaration[59,65] kind="var"
    declarations: VariableDeclarator[63,64]
      id: Identifier[63,64] name="q"
  body[3]: ExpressionStatement[65,75]
    expression: AssignmentExpression[65,74] operator="="
      left: MemberExpression[65,68]
        object: Identifier[65,66] name="q"
        property: Identifier[67,68] name="y"
      right: BinaryExpression[69,74] operator="+"
        left: MemberExpression[69,72]
          object: Identifier[69,70] name="q"
          property: Identifier[71,72] name="y"
        right: Literal[73,74] value=1 raw="1"
  body[4]: FunctionDeclaration[75,151]
    id: Identifier[84,85] name="f"
    params[0]: Identifier[86,87] name="o"
    params[1]: Identifier[88,89] name="p"
    body: BlockStatement[90,151]
      body[0]: ExpressionStatement[91,103]
        expression: AssignmentExpression[91,102] operator="="
          left: MemberExpression[91,95] computed
            object: Identifier[91,92] name="o"
            property: Identifier[93,94] name="k"
          right: BinaryExpression[96,102] operator="+"
            left: MemberExpression[96,100] computed
              object: Identifier[96,97] name="o"
              property: Identifier[98,99] name="k"
            right: Literal[101,102] value=1 raw="1"
      body[1]: ExpressionStatement[103,113]
        expression: AssignmentExpression[103,112] operator="="
          left: MemberExpression[103,106]
            object: Identifier[103,104] name="o"
            property: Identifier[105,106] name="y"
          right: BinaryExpression[107,112] operator="+"
            left: MemberExpression[107,110]
              object: Identifier[107,108] name="o"
              property: Identifier[109,110] name="z"
            right: Literal[111,112] value=1 raw="1"
      body[2]: ExpressionStatement[113,123]
        expression: AssignmentExpression[113,122] operator="="
          left: MemberExpression[113,116]
            object: Identifier[113,114] name="o"
            property: Identifier[115,116] name="y"
          right: BinaryExpression[117,122] operator="+"
            left: MemberExpression[117,120]
              object: Identifier[117,118] name="p"
              property: Identifier[119,120] name="y"
            right: Literal[121,122] value=1 raw="1"
      body[3]: ExpressionStatement[123,134]
        expression: AssignmentExpression[123,133] operator="="
          left: MemberExpression[123,126]
            object: Identifier[123,124] name="o"
            property: Identifier[125,126] name="y"
          right: BinaryExpression[127,133] operator="+"
            left: ChainExpression[127,131]
              expression: MemberExpression[127,131] optional
                object: Identifier[127,128] name="o"
                property: Identifier[130,131] name="y"
            right: Literal[132,133] value=1 raw="1"
      body[4]: WithStatement[134,150]
        object: Identifier[139,140] name="p"
        body: ExpressionStatement[141,150]
          expression: AssignmentExpression[141,150] operator="="
            left: MemberExpression[141,144]
              object: Identifier[141,142] name="p"
              property: Identifier[143,144] name="y"
            right: BinaryExpression[145,150] operator="+"
              left: MemberExpression[145,148]
                object: Identifier[145,146] name="p"
                property: Identifier[147,148] name="y"
              right: Literal[149,150] value=1 raw="1"
  body[5]: FunctionDeclaration[151,191]
    id: Identifier[160,161] name="g"
    params[0]: Identifier[162,163] name="o"
    params[1]: Identifier[164,165] name="b"
    body: BlockStatement[166,191]
      body[0]: ExpressionStatement[167,181]
        expression: AssignmentExpression[167,180] operator="="
          left: MemberExpression[167,172]
            object: MemberExpression[167,170]
              object: Identifier[167,168] name="o"
              property: Identifier[169,170] name="b"
            property: Identifier[171,172] name="c"
          right: BinaryExpression[173,180] operator="+"
            left: MemberExpression[173,178]
              object: MemberExpression[173,176]
                object: Identifier[173,174] name="o"
                property: Identifier[175,176] name="b"
              property: Identifier[177,178] name="c"
            right: Literal[179,180] value=1 raw="1"
      body[1]: ExpressionStatement[181,190]
        expression: AssignmentExpression[182,189] operator="="
          left: ObjectPattern[182,185]
            properties: Property[183,184] shorthand kind="init"
              key: Identifier[183,184] name="a"
              value: Identifier[183,184] name="a"
          right: BinaryExpression[186,189] operator="+"
            left: Identifier[186,187] name="b"
            right: Literal[188,189] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:134)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
class A{m(){this.x+=v,this.#o*=2}#o}o.y=o.y+1;var q;q.y=q.y+1;function f(o,p){o[k]=o[k]+1,o.y=o.z+1,o.y=p.y+1,o.y=o?.y+1;with(p)p.y=p.y+1}function g(o,y){o.b.c=o.b.c+1,({a}=y+1)}
```
