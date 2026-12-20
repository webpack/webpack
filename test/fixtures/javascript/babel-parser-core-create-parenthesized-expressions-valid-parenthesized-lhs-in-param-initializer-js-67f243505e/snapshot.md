## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] ([5,6] name[6,7] )[7,8] =[9,10] num[11,12] )[12,13] =>[14,16] {[17,18] }[18,19] ;[19,20] ([21,22] name[22,23] =[24,25] ([26,27] ([27,28] name[28,29] )[29,30] )[30,31] =[32,33] num[34,35] )[35,36] =>[37,39] {[40,41] }[41,42] ;[42,43] ([44,45] name[45,46] =[47,48] [[49,50] ([50,51] ([51,52] name[52,53] )[53,54] )[54,55] ][55,56] =[57,58] num[59,60] )[60,61] =>[62,64] {[65,66] }[66,67] ;[67,68] ([69,70] {[70,71] name[72,73] =[74,75] {[76,77] name[78,79] :[79,80] ([81,82] name[82,83] )[83,84] }[85,86] =[87,88] num[89,90] }[91,92] )[92,93] =>[94,96] {[97,98] }[98,99] ;[99,100] ([101,102] {[102,103] [[104,105] ([105,106] name[106,107] )[107,108] =[109,110] num[111,112] ][112,113] :[113,114] name[115,116] }[117,118] )[118,119] =>[120,122] {[123,124] }[124,125] ;[125,126] name[127,132] ([133,134] name[134,135] =[136,137] [[138,139] ([139,140] name[140,141] )[141,142] ][142,143] =[144,145] num[146,147] )[147,148] =>[149,151] {[152,153] }[153,154] ;[154,155] function[156,164] name[165,166] ([166,167] name[167,168] =[169,170] ([171,172] name[172,173] )[173,174] =[175,176] num[177,178] ,[178,179] [[180,181] name[181,182] =[183,184] [[185,186] ([186,187] ([187,188] name[188,189] )[189,190] )[190,191] ][191,192] =[193,194] num[195,196] ][196,197] )[197,198] {[199,200] }[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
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
          left: Identifier[28,29] name="a"
          right: Literal[34,35] value=1 raw="1"
      body: BlockStatement[40,42]
  body[2]: ExpressionStatement[44,68]
    expression: ArrowFunctionExpression[44,67]
      params: AssignmentPattern[45,60]
        left: Identifier[45,46] name="x"
        right: AssignmentExpression[49,60] operator="="
          left: ArrayPattern[49,56]
            elements: Identifier[52,53] name="a"
          right: Literal[59,60] value=1 raw="1"
      body: BlockStatement[65,67]
  body[3]: ExpressionStatement[69,100]
    expression: ArrowFunctionExpression[69,99]
      params: ObjectPattern[70,92]
        properties: Property[72,90] shorthand kind="init"
          key: Identifier[72,73] name="x"
          value: AssignmentPattern[72,90]
            left: Identifier[72,73] name="x"
            right: AssignmentExpression[76,90] operator="="
              left: ObjectPattern[76,86]
                properties: Property[78,84] kind="init"
                  key: Identifier[78,79] name="y"
                  value: Identifier[82,83] name="a"
              right: Literal[89,90] value=1 raw="1"
      body: BlockStatement[97,99]
  body[4]: ExpressionStatement[101,126]
    expression: ArrowFunctionExpression[101,125]
      params: ObjectPattern[102,118]
        properties: Property[104,116] computed kind="init"
          key: AssignmentExpression[105,112] operator="="
            left: Identifier[106,107] name="a"
            right: Literal[111,112] value=1 raw="1"
          value: Identifier[115,116] name="x"
      body: BlockStatement[123,125]
  body[5]: ExpressionStatement[127,155]
    expression: ArrowFunctionExpression[127,154] async
      params: AssignmentPattern[134,147]
        left: Identifier[134,135] name="x"
        right: AssignmentExpression[138,147] operator="="
          left: ArrayPattern[138,143]
            elements: Identifier[140,141] name="a"
          right: Literal[146,147] value=1 raw="1"
      body: BlockStatement[152,154]
  body[6]: FunctionDeclaration[156,201]
    id: Identifier[165,166] name="f"
    params[0]: AssignmentPattern[167,178]
      left: Identifier[167,168] name="x"
      right: AssignmentExpression[171,178] operator="="
        left: Identifier[172,173] name="a"
        right: Literal[177,178] value=1 raw="1"
    params[1]: ArrayPattern[180,197]
      elements: AssignmentPattern[181,196]
        left: Identifier[181,182] name="y"
        right: AssignmentExpression[185,196] operator="="
          left: ArrayPattern[185,192]
            elements: Identifier[188,189] name="a"
          right: Literal[195,196] value=1 raw="1"
    body: BlockStatement[199,201]
```

## prints {"mode":"beautify"}: code

```
(x = (a = 1)) => {};
(x = (a = 1)) => {};
(x = ([a] = 1)) => {};
({ x = ({ y: a } = 1) }) => {};
({ [a = 1]: x }) => {};
async (x = ([a] = 1)) => {};
function f(x = (a = 1), [y = ([a] = 1)]) {}
```

## prints {"mode":"minify"}: code

```
(x=(a=1))=>{};(x=(a=1))=>{};(x=([a]=1))=>{};({x=({y:a}=1)})=>{};({[a=1]:x})=>{};async(x=([a]=1))=>{};function f(x=(a=1),[y=([a]=1)]){}
```

## prints {"mode":"copy"}: code

```
(x = (a) = 1) => {};
(x = ((a)) = 1) => {};
(x = [((a))] = 1) => {};
({ x = { y: (a) } = 1 }) => {};
({ [(a) = 1]: x }) => {};
async (x = [(a)] = 1) => {};
function f(x = (a) = 1, [y = [((a))] = 1]) {}

```
