## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] )[3,4] =[5,6] ([7,8] name[8,9] )[9,10] =[11,12] num[13,14] )[14,15] =>[16,18] {[19,20] }[20,21] ;[21,22] ([23,24] [[24,25] ([25,26] name[26,27] )[27,28] ][28,29] =[30,31] [[32,33] ([33,34] name[34,35] )[35,36] ][36,37] =[38,39] num[40,41] )[41,42] =>[43,45] {[46,47] }[47,48] ;[48,49] ([50,51] [[51,52] ([52,53] name[53,54] )[54,55] =[56,57] ([58,59] name[59,60] )[60,61] =[62,63] num[64,65] ][65,66] )[66,67] =>[68,70] {[71,72] }[72,73] ;[73,74] ([75,76] {[76,77] name[78,79] :[79,80] ([81,82] name[82,83] )[83,84] =[85,86] ([87,88] name[88,89] )[89,90] =[91,92] num[93,94] }[95,96] )[96,97] =>[98,100] {[101,102] }[102,103] ;[103,104] ([105,106] name[106,107] =[108,109] ([110,111] [[111,112] ([112,113] name[113,114] )[114,115] ][115,116] =[117,118] num[119,120] )[120,121] =>[122,124] {[125,126] }[126,127] )[127,128] =>[129,131] {[132,133] }[133,134] ;[134,135] name[136,141] ([142,143] [[143,144] ([144,145] name[145,146] )[146,147] ][147,148] =[149,150] ([151,152] name[152,153] )[153,154] =[155,156] num[157,158] )[158,159] =>[160,162] {[163,164] }[164,165] ;[165,166] end=167
```

## parses: tree

```
Program[0,167] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: ArrowFunctionExpression[0,21]
      params: AssignmentPattern[1,14]
        left: Identifier[2,3] name="a"
        right: AssignmentExpression[7,14] operator="="
          left: Identifier[8,9] name="b"
          right: Literal[13,14] value=1 raw="1"
      body: BlockStatement[19,21]
  body[1]: ExpressionStatement[23,49]
    expression: ArrowFunctionExpression[23,48]
      params: AssignmentPattern[24,41]
        left: ArrayPattern[24,29]
          elements: Identifier[26,27] name="a"
        right: AssignmentExpression[32,41] operator="="
          left: ArrayPattern[32,37]
            elements: Identifier[34,35] name="b"
          right: Literal[40,41] value=1 raw="1"
      body: BlockStatement[46,48]
  body[2]: ExpressionStatement[50,74]
    expression: ArrowFunctionExpression[50,73]
      params: ArrayPattern[51,66]
        elements: AssignmentPattern[52,65]
          left: Identifier[53,54] name="a"
          right: AssignmentExpression[58,65] operator="="
            left: Identifier[59,60] name="b"
            right: Literal[64,65] value=1 raw="1"
      body: BlockStatement[71,73]
  body[3]: ExpressionStatement[75,104]
    expression: ArrowFunctionExpression[75,103]
      params: ObjectPattern[76,96]
        properties: Property[78,94] kind="init"
          key: Identifier[78,79] name="x"
          value: AssignmentPattern[81,94]
            left: Identifier[82,83] name="a"
            right: AssignmentExpression[87,94] operator="="
              left: Identifier[88,89] name="b"
              right: Literal[93,94] value=1 raw="1"
      body: BlockStatement[101,103]
  body[4]: ExpressionStatement[105,135]
    expression: ArrowFunctionExpression[105,134]
      params: AssignmentPattern[106,127]
        left: Identifier[106,107] name="x"
        right: ArrowFunctionExpression[110,127]
          params: AssignmentPattern[111,120]
            left: ArrayPattern[111,116]
              elements: Identifier[113,114] name="a"
            right: Literal[119,120] value=1 raw="1"
          body: BlockStatement[125,127]
      body: BlockStatement[132,134]
  body[5]: ExpressionStatement[136,166]
    expression: ArrowFunctionExpression[136,165] async
      params: AssignmentPattern[143,158]
        left: ArrayPattern[143,148]
          elements: Identifier[145,146] name="a"
        right: AssignmentExpression[151,158] operator="="
          left: Identifier[152,153] name="b"
          right: Literal[157,158] value=1 raw="1"
      body: BlockStatement[163,165]
```

## parses: errors

```
warning[1,2]:invalid-parenthesized-assignment warning[25,26]:invalid-parenthesized-assignment warning[52,53]:invalid-parenthesized-assignment warning[81,82]:invalid-parenthesized-assignment warning[112,113]:invalid-parenthesized-assignment warning[144,145]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:1)
```
