## tokenizes: tokens

```
{[0,1] name[2,3] ;[3,4] }[5,6] {[7,8] name[9,12] name[13,14] ;[14,15] name[16,17] ;[17,18] }[19,20] function[21,29] name[30,31] ([31,32] name[32,33] ,[33,34] name[35,36] )[36,37] {[38,39] return[40,46] name[47,48] +/-[49,50] name[51,52] ;[52,53] }[54,55] ([56,57] function[57,65] name[66,67] ([67,68] name[68,69] )[69,70] {[71,72] return[73,79] name[80,81] ;[81,82] }[83,84] )[84,85] ;[85,86] ([87,88] name[88,93] function[94,102] ([103,104] )[104,105] {[106,107] }[107,108] )[108,109] ;[109,110] ([111,112] name[112,117] function[118,126] name[127,128] ([128,129] )[129,130] {[131,132] }[132,133] )[133,134] ;[134,135] ([136,137] name[137,142] name[143,144] =>[145,147] name[148,149] )[149,150] ;[150,151] ([152,153] {[153,154] name[155,156] :[156,157] num[158,159] ,[159,160] name[161,162] }[163,164] )[164,165] ;[165,166] switch[167,173] ([174,175] name[175,176] )[176,177] {[178,179] case[180,184] num[185,186] :[186,187] name[188,191] name[192,193] ;[193,194] }[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: BlockStatement[0,6]
    body: ExpressionStatement[2,4]
      expression: Identifier[2,3] name="a"
  body[1]: BlockStatement[7,20]
    body[0]: VariableDeclaration[9,15] kind="let"
      declarations: VariableDeclarator[13,14]
        id: Identifier[13,14] name="b"
    body[1]: ExpressionStatement[16,18]
      expression: Identifier[16,17] name="b"
  body[2]: FunctionDeclaration[21,55]
    id: Identifier[30,31] name="f"
    params[0]: Identifier[32,33] name="c"
    params[1]: Identifier[35,36] name="d"
    body: BlockStatement[38,55]
      body: ReturnStatement[40,53]
        argument: BinaryExpression[47,52] operator="+"
          left: Identifier[47,48] name="c"
          right: Identifier[51,52] name="d"
  body[3]: ExpressionStatement[56,86]
    expression: FunctionExpression[57,84]
      id: Identifier[66,67] name="g"
      params: Identifier[68,69] name="h"
      body: BlockStatement[71,84]
        body: ReturnStatement[73,82]
          argument: Identifier[80,81] name="h"
  body[4]: ExpressionStatement[87,110]
    expression: FunctionExpression[88,108] async
      body: BlockStatement[106,108]
  body[5]: ExpressionStatement[111,135]
    expression: FunctionExpression[112,133] async
      id: Identifier[127,128] name="i"
      body: BlockStatement[131,133]
  body[6]: ExpressionStatement[136,151]
    expression: ArrowFunctionExpression[137,149] expression async
      params: Identifier[143,144] name="j"
      body: Identifier[148,149] name="j"
  body[7]: ExpressionStatement[152,166]
    expression: ObjectExpression[153,164]
      properties[0]: Property[155,159] kind="init"
        key: Identifier[155,156] name="k"
        value: Literal[158,159] value=1 raw="1"
      properties[1]: Property[161,162] shorthand kind="init"
        key: Identifier[161,162] name="l"
        value: Identifier[161,162] name="l"
  body[8]: SwitchStatement[167,196]
    discriminant: Identifier[175,176] name="m"
    cases: SwitchCase[180,194]
      test: Literal[185,186] value=1 raw="1"
      consequent: VariableDeclaration[188,194] kind="let"
        declarations: VariableDeclarator[192,193]
          id: Identifier[192,193] name="n"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
{a}{let b;b}function f(c,d){return c+d}(function g(h){return h});(async function(){});(async function i(){});async j=>j;({k:1,l:l});switch(m){case 1:let n}
```

## parses {"entry":"parseProgram","options":{"scopes":true},"fields":["childCount"]}: tree

```
Program[0,197] sourceType="module"
  body[0]: BlockStatement[0,6]
    body: ExpressionStatement[2,4]
      expression: Identifier[2,3] name="a"
  body[1]: BlockStatement[7,20]
    body[0]: VariableDeclaration[9,15] kind="let"
      declarations: VariableDeclarator[13,14]
        id: Identifier[13,14] name="b"
    body[1]: ExpressionStatement[16,18]
      expression: Identifier[16,17] name="b"
  body[2]: FunctionDeclaration[21,55]
    id: Identifier[30,31] name="f"
    params[0]: Identifier[32,33] name="c"
    params[1]: Identifier[35,36] name="d"
    body: BlockStatement[38,55]
      body: ReturnStatement[40,53]
        argument: BinaryExpression[47,52] operator="+"
          left: Identifier[47,48] name="c"
          right: Identifier[51,52] name="d"
  body[3]: ExpressionStatement[56,86]
    expression: FunctionExpression[57,84]
      id: Identifier[66,67] name="g"
      params: Identifier[68,69] name="h"
      body: BlockStatement[71,84]
        body: ReturnStatement[73,82]
          argument: Identifier[80,81] name="h"
  body[4]: ExpressionStatement[87,110]
    expression: FunctionExpression[88,108] async
      body: BlockStatement[106,108]
  body[5]: ExpressionStatement[111,135]
    expression: FunctionExpression[112,133] async
      id: Identifier[127,128] name="i"
      body: BlockStatement[131,133]
  body[6]: ExpressionStatement[136,151]
    expression: ArrowFunctionExpression[137,149] expression async
      params: Identifier[143,144] name="j"
      body: Identifier[148,149] name="j"
  body[7]: ExpressionStatement[152,166]
    expression: ObjectExpression[153,164]
      properties[0]: Property[155,159] kind="init"
        key: Identifier[155,156] name="k"
        value: Literal[158,159] value=1 raw="1"
      properties[1]: Property[161,162] shorthand kind="init"
        key: Identifier[161,162] name="l"
        value: Identifier[161,162] name="l"
  body[8]: SwitchStatement[167,196]
    discriminant: Identifier[175,176] name="m"
    cases: SwitchCase[180,194]
      test: Literal[185,186] value=1 raw="1"
      consequent: VariableDeclaration[188,194] kind="let"
        declarations: VariableDeclarator[192,193]
          id: Identifier[192,193] name="n"
```

## parses {"entry":"parseProgram","options":{"scopes":true},"fields":["childCount"]}: fields

```
Program[0,197] childCount=9
  BlockStatement[0,6] childCount=1
    ExpressionStatement[2,4] childCount=1
      Identifier[2,3] childCount=0
  BlockStatement[7,20] childCount=2
    VariableDeclaration[9,15] childCount=1
      VariableDeclarator[13,14] childCount=1
        Identifier[13,14] childCount=0
    ExpressionStatement[16,18] childCount=1
      Identifier[16,17] childCount=0
  FunctionDeclaration[21,55] childCount=4
    Identifier[30,31] childCount=0
    Identifier[32,33] childCount=0
    Identifier[35,36] childCount=0
    BlockStatement[38,55] childCount=1
      ReturnStatement[40,53] childCount=1
        BinaryExpression[47,52] childCount=2
          Identifier[47,48] childCount=0
          Identifier[51,52] childCount=0
  ExpressionStatement[56,86] childCount=1
    FunctionExpression[57,84] childCount=3
      Identifier[66,67] childCount=0
      Identifier[68,69] childCount=0
      BlockStatement[71,84] childCount=1
        ReturnStatement[73,82] childCount=1
          Identifier[80,81] childCount=0
  ExpressionStatement[87,110] childCount=1
    FunctionExpression[88,108] childCount=1
      BlockStatement[106,108] childCount=0
  ExpressionStatement[111,135] childCount=1
    FunctionExpression[112,133] childCount=2
      Identifier[127,128] childCount=0
      BlockStatement[131,133] childCount=0
  ExpressionStatement[136,151] childCount=1
    ArrowFunctionExpression[137,149] childCount=2
      Identifier[143,144] childCount=0
      Identifier[148,149] childCount=0
  ExpressionStatement[152,166] childCount=1
    ObjectExpression[153,164] childCount=2
      Property[155,159] childCount=2
        Identifier[155,156] childCount=0
        Literal[158,159] childCount=0
      Property[161,162] childCount=2
        Identifier[161,162] childCount=0
        Identifier[161,162] childCount=0
  SwitchStatement[167,196] childCount=2
    Identifier[175,176] childCount=0
    SwitchCase[180,194] childCount=2
      Literal[185,186] childCount=0
      VariableDeclaration[188,194] childCount=1
        VariableDeclarator[192,193] childCount=1
          Identifier[192,193] childCount=0
```
