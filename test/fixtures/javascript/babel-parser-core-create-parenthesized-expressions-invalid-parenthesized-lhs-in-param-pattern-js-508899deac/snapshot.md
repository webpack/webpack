## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] )[3,4] =[5,6] num[7,8] )[8,9] =>[10,12] {[13,14] }[14,15] ;[15,16] ([17,18] [[18,19] ([19,20] ([20,21] name[21,22] )[22,23] )[23,24] ][24,25] =[26,27] num[28,29] )[29,30] =>[31,33] {[34,35] }[35,36] ;[36,37] ([38,39] {[39,40] name[41,42] :[42,43] ([44,45] ([45,46] name[46,47] )[47,48] )[48,49] }[50,51] =[52,53] num[54,55] )[55,56] =>[57,59] {[60,61] }[61,62] ;[62,63] ([64,65] {[65,66] ...[67,70] ([70,71] name[71,72] )[72,73] }[74,75] =[76,77] num[78,79] )[79,80] =>[81,83] {[84,85] }[85,86] ;[86,87] name[88,93] ([94,95] [[95,96] ([96,97] name[97,98] )[98,99] ][99,100] =[101,102] num[103,104] )[104,105] =>[106,108] {[109,110] }[110,111] ;[111,112] ([113,114] name[114,115] =[116,117] [[118,119] ([119,120] name[120,121] )[121,122] ][122,123] =[124,125] num[126,127] ,[127,128] [[129,130] ([130,131] name[131,132] )[132,133] ][133,134] =[135,136] num[137,138] )[138,139] =>[140,142] {[143,144] }[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: ArrowFunctionExpression[0,15]
      params: AssignmentPattern[1,8]
        left: Identifier[2,3] name="a"
        right: Literal[7,8] value=1 raw="1"
      body: BlockStatement[13,15]
  body[1]: ExpressionStatement[17,37]
    expression: ArrowFunctionExpression[17,36]
      params: AssignmentPattern[18,29]
        left: ArrayPattern[18,25]
          elements: Identifier[21,22] name="a"
        right: Literal[28,29] value=1 raw="1"
      body: BlockStatement[34,36]
  body[2]: ExpressionStatement[38,63]
    expression: ArrowFunctionExpression[38,62]
      params: AssignmentPattern[39,55]
        left: ObjectPattern[39,51]
          properties: Property[41,49] kind="init"
            key: Identifier[41,42] name="x"
            value: Identifier[46,47] name="a"
        right: Literal[54,55] value=1 raw="1"
      body: BlockStatement[60,62]
  body[3]: ExpressionStatement[64,87]
    expression: ArrowFunctionExpression[64,86]
      params: AssignmentPattern[65,79]
        left: ObjectPattern[65,75]
          properties: RestElement[67,73]
            argument: Identifier[71,72] name="a"
        right: Literal[78,79] value=1 raw="1"
      body: BlockStatement[84,86]
  body[4]: ExpressionStatement[88,112]
    expression: ArrowFunctionExpression[88,111] async
      params: AssignmentPattern[95,104]
        left: ArrayPattern[95,100]
          elements: Identifier[97,98] name="a"
        right: Literal[103,104] value=1 raw="1"
      body: BlockStatement[109,111]
  body[5]: ExpressionStatement[113,146]
    expression: ArrowFunctionExpression[113,145]
      params[0]: AssignmentPattern[114,127]
        left: Identifier[114,115] name="x"
        right: AssignmentExpression[118,127] operator="="
          left: ArrayPattern[118,123]
            elements: Identifier[120,121] name="a"
          right: Literal[126,127] value=1 raw="1"
      params[1]: AssignmentPattern[129,138]
        left: ArrayPattern[129,134]
          elements: Identifier[131,132] name="b"
        right: Literal[137,138] value=1 raw="1"
      body: BlockStatement[143,145]
```

## parses: errors

```
warning[1,2]:invalid-parenthesized-assignment warning[19,20]:invalid-parenthesized-assignment warning[44,45]:invalid-parenthesized-assignment warning[70,71]:invalid-parenthesized-assignment warning[96,97]:invalid-parenthesized-assignment warning[130,131]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:1)
```
