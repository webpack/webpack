## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] ([5,6] name[6,7] )[7,8] =[9,10] num[11,12] )[12,13] =>[14,16] {[17,18] }[18,19] ;[19,20] ([21,22] name[22,23] =[24,25] [[26,27] ([27,28] name[28,29] )[29,30] ][30,31] =[32,33] num[34,35] )[35,36] =>[37,39] {[40,41] }[41,42] ;[42,43] ([44,45] name[45,46] =[47,48] {[49,50] name[51,52] :[52,53] ([54,55] name[55,56] )[56,57] }[58,59] =[60,61] num[62,63] )[63,64] =>[65,67] {[68,69] }[69,70] ;[70,71] ([72,73] name[73,74] =[75,76] name[77,78] =[79,80] ([81,82] name[82,83] )[83,84] =[85,86] num[87,88] )[88,89] =>[90,92] {[93,94] }[94,95] ;[95,96] ([97,98] name[98,99] =[100,101] name[102,103] ([103,104] ([104,105] name[105,106] )[106,107] =[108,109] num[110,111] )[111,112] )[112,113] =>[114,116] {[117,118] }[118,119] ;[119,120] ([121,122] name[122,123] =[124,125] [[126,127] ([127,128] name[128,129] )[129,130] =[131,132] num[133,134] ][134,135] )[135,136] =>[137,139] {[140,141] }[141,142] ;[142,143] ([144,145] name[145,146] =[147,148] name[149,150] ?[151,152] ([153,154] name[154,155] )[155,156] =[157,158] num[159,160] :[161,162] num[163,164] )[164,165] =>[166,168] {[169,170] }[170,171] ;[171,172] ([173,174] name[174,175] ,[175,176] name[177,178] =[179,180] ([181,182] name[182,183] )[183,184] =[185,186] num[187,188] )[188,189] =>[190,192] {[193,194] }[194,195] ;[195,196] name[197,202] ([203,204] name[204,205] =[206,207] ([208,209] name[209,210] )[210,211] =[212,213] num[214,215] )[215,216] =>[217,219] {[220,221] }[221,222] ;[222,223] end=224
```

## parses: tree

```
Program[0,224] sourceType="module"
  body[0]: ExpressionStatement[0,20]
    expression: ArrowFunctionExpression[0,19]
      params: AssignmentPattern[1,12]
        left: Identifier[1,2] name="x"
        right: AssignmentExpression[5,12] operator="="
          left: Identifier[6,7] name="a"
          right: Literal[11,12] value=1 raw="1"
      body: BlockStatement[17,19]
  body[1]: ExpressionStatement[21,43]
    expression: ArrowFunctionExpression[21,42]
      params: AssignmentPattern[22,35]
        left: Identifier[22,23] name="x"
        right: AssignmentExpression[26,35] operator="="
          left: ArrayPattern[26,31]
            elements: Identifier[28,29] name="a"
          right: Literal[34,35] value=1 raw="1"
      body: BlockStatement[40,42]
  body[2]: ExpressionStatement[44,71]
    expression: ArrowFunctionExpression[44,70]
      params: AssignmentPattern[45,63]
        left: Identifier[45,46] name="x"
        right: AssignmentExpression[49,63] operator="="
          left: ObjectPattern[49,59]
            properties: Property[51,57] kind="init"
              key: Identifier[51,52] name="b"
              value: Identifier[55,56] name="a"
          right: Literal[62,63] value=1 raw="1"
      body: BlockStatement[68,70]
  body[3]: ExpressionStatement[72,96]
    expression: ArrowFunctionExpression[72,95]
      params: AssignmentPattern[73,88]
        left: Identifier[73,74] name="x"
        right: AssignmentExpression[77,88] operator="="
          left: Identifier[77,78] name="y"
          right: AssignmentExpression[81,88] operator="="
            left: Identifier[82,83] name="a"
            right: Literal[87,88] value=1 raw="1"
      body: BlockStatement[93,95]
  body[4]: ExpressionStatement[97,120]
    expression: ArrowFunctionExpression[97,119]
      params: AssignmentPattern[98,112]
        left: Identifier[98,99] name="x"
        right: CallExpression[102,112]
          callee: Identifier[102,103] name="f"
          arguments: AssignmentExpression[104,111] operator="="
            left: Identifier[105,106] name="a"
            right: Literal[110,111] value=1 raw="1"
      body: BlockStatement[117,119]
  body[5]: ExpressionStatement[121,143]
    expression: ArrowFunctionExpression[121,142]
      params: AssignmentPattern[122,135]
        left: Identifier[122,123] name="x"
        right: ArrayExpression[126,135]
          elements: AssignmentExpression[127,134] operator="="
            left: Identifier[128,129] name="a"
            right: Literal[133,134] value=1 raw="1"
      body: BlockStatement[140,142]
  body[6]: ExpressionStatement[144,172]
    expression: ArrowFunctionExpression[144,171]
      params: AssignmentPattern[145,164]
        left: Identifier[145,146] name="x"
        right: ConditionalExpression[149,164]
          test: Identifier[149,150] name="y"
          consequent: AssignmentExpression[153,160] operator="="
            left: Identifier[154,155] name="a"
            right: Literal[159,160] value=1 raw="1"
          alternate: Literal[163,164] value=2 raw="2"
      body: BlockStatement[169,171]
  body[7]: ExpressionStatement[173,196]
    expression: ArrowFunctionExpression[173,195]
      params[0]: Identifier[174,175] name="x"
      params[1]: AssignmentPattern[177,188]
        left: Identifier[177,178] name="y"
        right: AssignmentExpression[181,188] operator="="
          left: Identifier[182,183] name="a"
          right: Literal[187,188] value=1 raw="1"
      body: BlockStatement[193,195]
  body[8]: ExpressionStatement[197,223]
    expression: ArrowFunctionExpression[197,222] async
      params: AssignmentPattern[204,215]
        left: Identifier[204,205] name="x"
        right: AssignmentExpression[208,215] operator="="
          left: Identifier[209,210] name="a"
          right: Literal[214,215] value=1 raw="1"
      body: BlockStatement[220,222]
```

## prints {"mode":"beautify"}: code

```
(x = (a = 1)) => {};
(x = ([a] = 1)) => {};
(x = ({ b: a } = 1)) => {};
(x = (y = a = 1)) => {};
(x = f(a = 1)) => {};
(x = [a = 1]) => {};
(x = (y ? a = 1 : 2)) => {};
(x, y = (a = 1)) => {};
async (x = (a = 1)) => {};
```

## prints {"mode":"minify"}: code

```
(x=(a=1))=>{};(x=([a]=1))=>{};(x=({b:a}=1))=>{};(x=(y=a=1))=>{};(x=f(a=1))=>{};(x=[a=1])=>{};(x=(y?a=1:2))=>{};(x,y=(a=1))=>{};async(x=(a=1))=>{};
```

## prints {"mode":"copy"}: code

```
(x = (a) = 1) => {};
(x = [(a)] = 1) => {};
(x = { b: (a) } = 1) => {};
(x = y = (a) = 1) => {};
(x = f((a) = 1)) => {};
(x = [(a) = 1]) => {};
(x = y ? (a) = 1 : 2) => {};
(x, y = (a) = 1) => {};
async (x = (a) = 1) => {};

```
