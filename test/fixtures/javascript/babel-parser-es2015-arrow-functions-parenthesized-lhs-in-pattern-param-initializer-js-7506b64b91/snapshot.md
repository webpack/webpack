## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] =[4,5] ([6,7] name[7,8] )[8,9] =[10,11] num[12,13] ][13,14] )[14,15] =>[16,18] {[19,20] }[20,21] ;[21,22] ([23,24] {[24,25] name[26,27] =[28,29] ([30,31] name[31,32] )[32,33] =[34,35] num[36,37] }[38,39] )[39,40] =>[41,43] {[44,45] }[45,46] ;[46,47] ([48,49] {[49,50] name[51,52] :[52,53] name[54,55] =[56,57] ([58,59] name[59,60] )[60,61] =[62,63] num[64,65] }[66,67] )[67,68] =>[69,71] {[72,73] }[73,74] ;[74,75] ([76,77] [[77,78] name[78,79] =[80,81] [[82,83] ([83,84] name[84,85] )[85,86] ][86,87] =[88,89] num[90,91] ][91,92] =[93,94] [[95,96] ][96,97] )[97,98] =>[99,101] {[102,103] }[103,104] ;[104,105] ([106,107] ...[107,110] [[110,111] name[111,112] =[113,114] ([115,116] name[116,117] )[117,118] =[119,120] num[121,122] ][122,123] )[123,124] =>[125,127] {[128,129] }[129,130] ;[130,131] name[132,137] ([138,139] {[139,140] name[141,142] =[143,144] ([145,146] name[146,147] )[147,148] =[149,150] num[151,152] }[153,154] )[154,155] =>[156,158] {[159,160] }[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: ArrowFunctionExpression[0,21]
      params: ArrayPattern[1,14]
        elements: AssignmentPattern[2,13]
          left: Identifier[2,3] name="x"
          right: AssignmentExpression[6,13] operator="="
            left: Identifier[7,8] name="a"
            right: Literal[12,13] value=1 raw="1"
      body: BlockStatement[19,21]
  body[1]: ExpressionStatement[23,47]
    expression: ArrowFunctionExpression[23,46]
      params: ObjectPattern[24,39]
        properties: Property[26,37] shorthand kind="init"
          key: Identifier[26,27] name="x"
          value: AssignmentPattern[26,37]
            left: Identifier[26,27] name="x"
            right: AssignmentExpression[30,37] operator="="
              left: Identifier[31,32] name="a"
              right: Literal[36,37] value=1 raw="1"
      body: BlockStatement[44,46]
  body[2]: ExpressionStatement[48,75]
    expression: ArrowFunctionExpression[48,74]
      params: ObjectPattern[49,67]
        properties: Property[51,65] kind="init"
          key: Identifier[51,52] name="x"
          value: AssignmentPattern[54,65]
            left: Identifier[54,55] name="y"
            right: AssignmentExpression[58,65] operator="="
              left: Identifier[59,60] name="a"
              right: Literal[64,65] value=1 raw="1"
      body: BlockStatement[72,74]
  body[3]: ExpressionStatement[76,105]
    expression: ArrowFunctionExpression[76,104]
      params: AssignmentPattern[77,97]
        left: ArrayPattern[77,92]
          elements: AssignmentPattern[78,91]
            left: Identifier[78,79] name="x"
            right: AssignmentExpression[82,91] operator="="
              left: ArrayPattern[82,87]
                elements: Identifier[84,85] name="a"
              right: Literal[90,91] value=1 raw="1"
        right: ArrayExpression[95,97]
      body: BlockStatement[102,104]
  body[4]: ExpressionStatement[106,131]
    expression: ArrowFunctionExpression[106,130]
      params: RestElement[107,123]
        argument: ArrayPattern[110,123]
          elements: AssignmentPattern[111,122]
            left: Identifier[111,112] name="x"
            right: AssignmentExpression[115,122] operator="="
              left: Identifier[116,117] name="a"
              right: Literal[121,122] value=1 raw="1"
      body: BlockStatement[128,130]
  body[5]: ExpressionStatement[132,162]
    expression: ArrowFunctionExpression[132,161] async
      params: ObjectPattern[139,154]
        properties: Property[141,152] shorthand kind="init"
          key: Identifier[141,142] name="x"
          value: AssignmentPattern[141,152]
            left: Identifier[141,142] name="x"
            right: AssignmentExpression[145,152] operator="="
              left: Identifier[146,147] name="a"
              right: Literal[151,152] value=1 raw="1"
      body: BlockStatement[159,161]
```

## prints {"mode":"beautify"}: code

```
([x = (a = 1)]) => {};
({ x = a = 1 }) => {};
({ x: y = (a = 1) }) => {};
([x = ([a] = 1)] = []) => {};
(...[x = (a = 1)]) => {};
async ({ x = a = 1 }) => {};
```

## prints {"mode":"minify"}: code

```
([x=(a=1)])=>{};({x=a=1})=>{};({x:y=(a=1)})=>{};([x=([a]=1)]=[])=>{};(...[x=(a=1)])=>{};async({x=a=1})=>{};
```

## prints {"mode":"copy"}: code

```
([x = (a) = 1]) => {};
({ x = (a) = 1 }) => {};
({ x: y = (a) = 1 }) => {};
([x = [(a)] = 1] = []) => {};
(...[x = (a) = 1]) => {};
async ({ x = (a) = 1 }) => {};

```
