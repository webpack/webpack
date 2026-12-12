## tokenizes: tokens

```
([0,1] {[1,2] [[3,4] ([4,5] name[5,6] )[6,7] =[8,9] num[10,11] ][11,12] :[12,13] name[14,15] }[16,17] )[17,18] =>[19,21] {[22,23] }[23,24] ;[24,25] ([26,27] [[27,28] {[28,29] [[30,31] ([31,32] name[32,33] )[33,34] =[35,36] num[37,38] ][38,39] :[39,40] name[41,42] }[43,44] ][44,45] )[45,46] =>[47,49] {[50,51] }[51,52] ;[52,53] ([54,55] {[55,56] name[57,58] :[58,59] {[60,61] [[62,63] ([63,64] name[64,65] )[65,66] =[67,68] num[69,70] ][70,71] :[71,72] name[73,74] }[75,76] }[77,78] )[78,79] =>[80,82] {[83,84] }[84,85] ;[85,86] ([87,88] {[88,89] [[90,91] ([91,92] name[92,93] )[93,94] =[95,96] num[97,98] ][98,99] :[99,100] name[101,102] }[103,104] =[105,106] {[107,108] }[108,109] )[109,110] =>[111,113] {[114,115] }[115,116] ;[116,117] name[118,123] ([124,125] {[125,126] [[127,128] ([128,129] name[129,130] )[130,131] =[132,133] num[134,135] ][135,136] :[136,137] name[138,139] }[140,141] )[141,142] =>[143,145] {[146,147] }[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: ArrowFunctionExpression[0,24]
      params: ObjectPattern[1,17]
        properties: Property[3,15] computed kind="init"
          key: AssignmentExpression[4,11] operator="="
            left: Identifier[5,6] name="a"
            right: Literal[10,11] value=1 raw="1"
          value: Identifier[14,15] name="x"
      body: BlockStatement[22,24]
  body[1]: ExpressionStatement[26,53]
    expression: ArrowFunctionExpression[26,52]
      params: ArrayPattern[27,45]
        elements: ObjectPattern[28,44]
          properties: Property[30,42] computed kind="init"
            key: AssignmentExpression[31,38] operator="="
              left: Identifier[32,33] name="a"
              right: Literal[37,38] value=1 raw="1"
            value: Identifier[41,42] name="x"
      body: BlockStatement[50,52]
  body[2]: ExpressionStatement[54,86]
    expression: ArrowFunctionExpression[54,85]
      params: ObjectPattern[55,78]
        properties: Property[57,76] kind="init"
          key: Identifier[57,58] name="y"
          value: ObjectPattern[60,76]
            properties: Property[62,74] computed kind="init"
              key: AssignmentExpression[63,70] operator="="
                left: Identifier[64,65] name="a"
                right: Literal[69,70] value=1 raw="1"
              value: Identifier[73,74] name="x"
      body: BlockStatement[83,85]
  body[3]: ExpressionStatement[87,117]
    expression: ArrowFunctionExpression[87,116]
      params: AssignmentPattern[88,109]
        left: ObjectPattern[88,104]
          properties: Property[90,102] computed kind="init"
            key: AssignmentExpression[91,98] operator="="
              left: Identifier[92,93] name="a"
              right: Literal[97,98] value=1 raw="1"
            value: Identifier[101,102] name="x"
        right: ObjectExpression[107,109]
      body: BlockStatement[114,116]
  body[4]: ExpressionStatement[118,149]
    expression: ArrowFunctionExpression[118,148] async
      params: ObjectPattern[125,141]
        properties: Property[127,139] computed kind="init"
          key: AssignmentExpression[128,135] operator="="
            left: Identifier[129,130] name="a"
            right: Literal[134,135] value=1 raw="1"
          value: Identifier[138,139] name="x"
      body: BlockStatement[146,148]
```

## prints {"mode":"beautify"}: code

```
({ [a = 1]: x }) => {};
([{ [a = 1]: x }]) => {};
({ y: { [a = 1]: x } }) => {};
({ [a = 1]: x } = {}) => {};
async ({ [a = 1]: x }) => {};
```

## prints {"mode":"minify"}: code

```
({[a=1]:x})=>{};([{[a=1]:x}])=>{};({y:{[a=1]:x}})=>{};({[a=1]:x}={})=>{};async({[a=1]:x})=>{};
```

## prints {"mode":"copy"}: code

```
({ [(a) = 1]: x }) => {};
([{ [(a) = 1]: x }]) => {};
({ y: { [(a) = 1]: x } }) => {};
({ [(a) = 1]: x } = {}) => {};
async ({ [(a) = 1]: x }) => {};

```
