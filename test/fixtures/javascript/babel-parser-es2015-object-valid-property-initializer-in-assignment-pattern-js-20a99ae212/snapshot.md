## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] =[3,4] num[4,5] }[5,6] =[7,8] num[9,10] )[10,11] ;[11,12] [[13,14] {[14,15] name[15,16] =[16,17] num[17,18] }[18,19] ][19,20] =[21,22] num[23,24] ;[24,25] ([26,27] {[27,28] name[28,29] :[29,30] {[31,32] name[32,33] =[33,34] num[34,35] }[35,36] }[36,37] =[38,39] num[40,41] )[41,42] ;[42,43] ([44,45] {[45,46] name[46,47] :[47,48] [[49,50] {[50,51] name[51,52] =[52,53] num[53,54] }[54,55] ][55,56] }[56,57] =[58,59] name[60,61] )[61,62] ;[62,63] [[64,65] {[65,66] name[66,67] =[67,68] num[68,69] }[69,70] ,[70,71] [[72,73] {[73,74] name[74,75] =[75,76] num[76,77] }[77,78] ][78,79] ][79,80] =[81,82] num[83,84] ;[84,85] [[86,87] {[87,88] name[88,89] =[89,90] num[90,91] }[91,92] =[93,94] {[95,96] }[96,97] ][97,98] =[99,100] num[101,102] ;[102,103] for[104,107] ([108,109] {[109,110] name[110,111] =[111,112] num[112,113] }[113,114] name[115,117] name[118,119] )[119,120] ;[120,121] ([122,123] {[123,124] name[124,125] =[125,126] num[126,127] }[127,128] )[128,129] =>[130,132] num[133,134] ;[134,135] name[136,141] ([142,143] {[143,144] name[144,145] =[145,146] num[146,147] }[147,148] )[148,149] =>[150,152] num[153,154] ;[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[1,10] operator="="
      left: ObjectPattern[1,6]
        properties: Property[2,5] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: AssignmentPattern[2,5]
            left: Identifier[2,3] name="a"
            right: Literal[4,5] value=1 raw="1"
      right: Literal[9,10] value=0 raw="0"
  body[1]: ExpressionStatement[13,25]
    expression: AssignmentExpression[13,24] operator="="
      left: ArrayPattern[13,20]
        elements: ObjectPattern[14,19]
          properties: Property[15,18] shorthand kind="init"
            key: Identifier[15,16] name="a"
            value: AssignmentPattern[15,18]
              left: Identifier[15,16] name="a"
              right: Literal[17,18] value=1 raw="1"
      right: Literal[23,24] value=0 raw="0"
  body[2]: ExpressionStatement[26,43]
    expression: AssignmentExpression[27,41] operator="="
      left: ObjectPattern[27,37]
        properties: Property[28,36] kind="init"
          key: Identifier[28,29] name="b"
          value: ObjectPattern[31,36]
            properties: Property[32,35] shorthand kind="init"
              key: Identifier[32,33] name="a"
              value: AssignmentPattern[32,35]
                left: Identifier[32,33] name="a"
                right: Literal[34,35] value=1 raw="1"
      right: Literal[40,41] value=0 raw="0"
  body[3]: ExpressionStatement[44,63]
    expression: AssignmentExpression[45,61] operator="="
      left: ObjectPattern[45,57]
        properties: Property[46,56] kind="init"
          key: Identifier[46,47] name="a"
          value: ArrayPattern[49,56]
            elements: ObjectPattern[50,55]
              properties: Property[51,54] shorthand kind="init"
                key: Identifier[51,52] name="b"
                value: AssignmentPattern[51,54]
                  left: Identifier[51,52] name="b"
                  right: Literal[53,54] value=1 raw="1"
      right: Identifier[60,61] name="c"
  body[4]: ExpressionStatement[64,85]
    expression: AssignmentExpression[64,84] operator="="
      left: ArrayPattern[64,80]
        elements[0]: ObjectPattern[65,70]
          properties: Property[66,69] shorthand kind="init"
            key: Identifier[66,67] name="a"
            value: AssignmentPattern[66,69]
              left: Identifier[66,67] name="a"
              right: Literal[68,69] value=1 raw="1"
        elements[1]: ArrayPattern[72,79]
          elements: ObjectPattern[73,78]
            properties: Property[74,77] shorthand kind="init"
              key: Identifier[74,75] name="b"
              value: AssignmentPattern[74,77]
                left: Identifier[74,75] name="b"
                right: Literal[76,77] value=2 raw="2"
      right: Literal[83,84] value=0 raw="0"
  body[5]: ExpressionStatement[86,103]
    expression: AssignmentExpression[86,102] operator="="
      left: ArrayPattern[86,98]
        elements: AssignmentPattern[87,97]
          left: ObjectPattern[87,92]
            properties: Property[88,91] shorthand kind="init"
              key: Identifier[88,89] name="a"
              value: AssignmentPattern[88,91]
                left: Identifier[88,89] name="a"
                right: Literal[90,91] value=1 raw="1"
          right: ObjectExpression[95,97]
      right: Literal[101,102] value=0 raw="0"
  body[6]: ForOfStatement[104,121]
    left: ObjectPattern[109,114]
      properties: Property[110,113] shorthand kind="init"
        key: Identifier[110,111] name="a"
        value: AssignmentPattern[110,113]
          left: Identifier[110,111] name="a"
          right: Literal[112,113] value=1 raw="1"
    right: Identifier[118,119] name="y"
    body: EmptyStatement[120,121]
  body[7]: ExpressionStatement[122,135]
    expression: ArrowFunctionExpression[122,134] expression
      params: ObjectPattern[123,128]
        properties: Property[124,127] shorthand kind="init"
          key: Identifier[124,125] name="a"
          value: AssignmentPattern[124,127]
            left: Identifier[124,125] name="a"
            right: Literal[126,127] value=1 raw="1"
      body: Literal[133,134] value=0 raw="0"
  body[8]: ExpressionStatement[136,155]
    expression: ArrowFunctionExpression[136,154] expression async
      params: ObjectPattern[143,148]
        properties: Property[144,147] shorthand kind="init"
          key: Identifier[144,145] name="a"
          value: AssignmentPattern[144,147]
            left: Identifier[144,145] name="a"
            right: Literal[146,147] value=1 raw="1"
      body: Literal[153,154] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
({ a = 1 } = 0);
[{ a = 1 }] = 0;
({ b: { a = 1 } } = 0);
({ a: [{ b = 1 }] } = c);
[{ a = 1 }, [{ b = 2 }]] = 0;
[{ a = 1 } = {}] = 0;
for ({ a = 1 } of y) ;
({ a = 1 }) => 0;
async ({ a = 1 }) => 0;
```

## prints {"mode":"minify"}: code

```
({a=1}=0);[{a=1}]=0;({b:{a=1}}=0);({a:[{b=1}]}=c);[{a=1},[{b=2}]]=0;[{a=1}={}]=0;for({a=1}of y);({a=1})=>0;async({a=1})=>0;
```

## prints {"mode":"copy"}: code

```
({a=1} = 0);
[{a=1}] = 0;
({b: {a=1}} = 0);
({a: [{b=1}]} = c);
[{a=1}, [{b=2}]] = 0;
[{a=1} = {}] = 0;
for ({a=1} of y);
({a=1}) => 0;
async ({a=1}) => 0;

```
