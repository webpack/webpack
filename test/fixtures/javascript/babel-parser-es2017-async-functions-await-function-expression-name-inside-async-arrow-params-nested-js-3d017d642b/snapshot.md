## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] ([11,12] function[12,20] name[21,26] ([26,27] )[27,28] {[29,30] }[30,31] )[31,32] )[32,33] =>[34,36] {[37,38] }[38,39] ;[39,40] name[41,46] ([47,48] [[48,49] name[49,50] =[51,52] function[53,61] name[62,67] ([67,68] )[68,69] {[70,71] }[71,72] ][72,73] )[73,74] =>[75,77] {[78,79] }[79,80] ;[80,81] name[82,87] ([88,89] {[89,90] [[91,92] function[92,100] name[101,106] ([106,107] )[107,108] {[109,110] }[110,111] ][111,112] :[112,113] name[114,115] }[116,117] )[117,118] =>[119,121] {[122,123] }[123,124] ;[124,125] name[126,131] ([132,133] name[133,134] =[135,136] name[137,142] ([143,144] name[144,145] =[146,147] function[148,156] name[157,162] ([162,163] )[163,164] {[165,166] }[166,167] )[167,168] =>[169,171] {[172,173] }[173,174] )[174,175] =>[176,178] {[179,180] }[180,181] ;[181,182] function[183,191] name[192,193] ([193,194] )[194,195] {[196,197] name[200,205] ([206,207] name[207,208] =[209,210] function[211,219] name[220,225] ([225,226] )[226,227] {[228,229] }[229,230] )[230,231] =>[232,234] {[235,236] }[236,237] ;[237,238] }[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="script"
  body[0]: ExpressionStatement[0,40]
    expression: ArrowFunctionExpression[0,39] async
      params: AssignmentPattern[7,32]
        left: Identifier[7,8] name="x"
        right: FunctionExpression[12,31]
          id: Identifier[21,26] name="await"
          body: BlockStatement[29,31]
      body: BlockStatement[37,39]
  body[1]: ExpressionStatement[41,81]
    expression: ArrowFunctionExpression[41,80] async
      params: ArrayPattern[48,73]
        elements: AssignmentPattern[49,72]
          left: Identifier[49,50] name="x"
          right: FunctionExpression[53,72]
            id: Identifier[62,67] name="await"
            body: BlockStatement[70,72]
      body: BlockStatement[78,80]
  body[2]: ExpressionStatement[82,125]
    expression: ArrowFunctionExpression[82,124] async
      params: ObjectPattern[89,117]
        properties: Property[91,115] computed kind="init"
          key: FunctionExpression[92,111]
            id: Identifier[101,106] name="await"
            body: BlockStatement[109,111]
          value: Identifier[114,115] name="x"
      body: BlockStatement[122,124]
  body[3]: ExpressionStatement[126,182]
    expression: ArrowFunctionExpression[126,181] async
      params: AssignmentPattern[133,174]
        left: Identifier[133,134] name="x"
        right: ArrowFunctionExpression[137,174] async
          params: AssignmentPattern[144,167]
            left: Identifier[144,145] name="y"
            right: FunctionExpression[148,167]
              id: Identifier[157,162] name="await"
              body: BlockStatement[165,167]
          body: BlockStatement[172,174]
      body: BlockStatement[179,181]
  body[4]: FunctionDeclaration[183,240]
    id: Identifier[192,193] name="f"
    body: BlockStatement[196,240]
      body: ExpressionStatement[200,238]
        expression: ArrowFunctionExpression[200,237] async
          params: AssignmentPattern[207,230]
            left: Identifier[207,208] name="x"
            right: FunctionExpression[211,230]
              id: Identifier[220,225] name="await"
              body: BlockStatement[228,230]
          body: BlockStatement[235,237]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:21)
```
