## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] name[19,20] =[21,22] ([23,24] name[24,29] )[29,30] ?[31,32] num[33,34] :[35,36] num[37,38] ;[38,39] name[42,43] =[44,45] name[46,51] num[52,53] ?[54,55] num[56,57] :[58,59] num[60,61] ;[61,62] name[65,66] =[67,68] ([69,70] name[70,75] num[76,77] )[77,78] ?[79,80] num[81,82] :[83,84] num[85,86] ;[86,87] name[90,91] =[92,93] num[94,95] ?[96,97] name[98,103] :[104,105] name[106,111] ;[111,112] name[115,116] =[117,118] num[119,120] ?[121,122] name[123,128] num[129,130] :[131,132] name[133,138] num[139,140] ;[140,141] }[142,143] function[145,153] *[153,154] name[155,157] ([157,158] )[158,159] {[160,161] name[164,165] =[166,167] name[168,173] *[173,174] num[175,176] ?[177,178] num[179,180] :[181,182] num[183,184] ;[184,185] name[188,189] =[190,191] ([192,193] name[193,198] *[198,199] num[200,201] )[201,202] ?[203,204] num[205,206] :[207,208] num[209,210] ;[210,211] name[214,215] =[216,217] num[218,219] ?[220,221] name[222,227] *[227,228] num[229,230] :[231,232] name[233,238] *[238,239] num[240,241] ;[241,242] }[243,244] name[246,251] function[252,260] name[261,263] ([263,264] )[264,265] {[266,267] name[270,271] =[272,273] name[274,279] num[280,281] ?[282,283] num[284,285] :[286,287] num[288,289] ;[289,290] name[293,294] =[295,296] ([297,298] name[298,303] num[304,305] )[305,306] ?[307,308] num[309,310] :[311,312] num[313,314] ;[314,315] name[318,319] =[320,321] num[322,323] ?[324,325] name[326,331] num[332,333] :[334,335] name[336,341] num[342,343] ;[343,344] }[345,346] end=347
```

## parses: tree

```
Program[0,347] sourceType="module"
  body[0]: FunctionDeclaration[0,143] generator
    id: Identifier[10,12] name="f1"
    body: BlockStatement[15,143]
      body[0]: ExpressionStatement[19,39]
        expression: AssignmentExpression[19,38] operator="="
          left: Identifier[19,20] name="a"
          right: ConditionalExpression[23,38]
            test: YieldExpression[24,29]
            consequent: Literal[33,34] value=1 raw="1"
            alternate: Literal[37,38] value=1 raw="1"
      body[1]: ExpressionStatement[42,62]
        expression: AssignmentExpression[42,61] operator="="
          left: Identifier[42,43] name="a"
          right: YieldExpression[46,61]
            argument: ConditionalExpression[52,61]
              test: Literal[52,53] value=1 raw="1"
              consequent: Literal[56,57] value=1 raw="1"
              alternate: Literal[60,61] value=1 raw="1"
      body[2]: ExpressionStatement[65,87]
        expression: AssignmentExpression[65,86] operator="="
          left: Identifier[65,66] name="a"
          right: ConditionalExpression[69,86]
            test: YieldExpression[70,77]
              argument: Literal[76,77] value=1 raw="1"
            consequent: Literal[81,82] value=1 raw="1"
            alternate: Literal[85,86] value=1 raw="1"
      body[3]: ExpressionStatement[90,112]
        expression: AssignmentExpression[90,111] operator="="
          left: Identifier[90,91] name="a"
          right: ConditionalExpression[94,111]
            test: Literal[94,95] value=1 raw="1"
            consequent: YieldExpression[98,103]
            alternate: YieldExpression[106,111]
      body[4]: ExpressionStatement[115,141]
        expression: AssignmentExpression[115,140] operator="="
          left: Identifier[115,116] name="a"
          right: ConditionalExpression[119,140]
            test: Literal[119,120] value=1 raw="1"
            consequent: YieldExpression[123,130]
              argument: Literal[129,130] value=1 raw="1"
            alternate: YieldExpression[133,140]
              argument: Literal[139,140] value=1 raw="1"
  body[1]: FunctionDeclaration[145,244] generator
    id: Identifier[155,157] name="f2"
    body: BlockStatement[160,244]
      body[0]: ExpressionStatement[164,185]
        expression: AssignmentExpression[164,184] operator="="
          left: Identifier[164,165] name="a"
          right: YieldExpression[168,184] delegate
            argument: ConditionalExpression[175,184]
              test: Literal[175,176] value=1 raw="1"
              consequent: Literal[179,180] value=1 raw="1"
              alternate: Literal[183,184] value=1 raw="1"
      body[1]: ExpressionStatement[188,211]
        expression: AssignmentExpression[188,210] operator="="
          left: Identifier[188,189] name="a"
          right: ConditionalExpression[192,210]
            test: YieldExpression[193,201] delegate
              argument: Literal[200,201] value=1 raw="1"
            consequent: Literal[205,206] value=1 raw="1"
            alternate: Literal[209,210] value=1 raw="1"
      body[2]: ExpressionStatement[214,242]
        expression: AssignmentExpression[214,241] operator="="
          left: Identifier[214,215] name="a"
          right: ConditionalExpression[218,241]
            test: Literal[218,219] value=1 raw="1"
            consequent: YieldExpression[222,230] delegate
              argument: Literal[229,230] value=1 raw="1"
            alternate: YieldExpression[233,241] delegate
              argument: Literal[240,241] value=1 raw="1"
  body[2]: FunctionDeclaration[246,346] async
    id: Identifier[261,263] name="f3"
    body: BlockStatement[266,346]
      body[0]: ExpressionStatement[270,290]
        expression: AssignmentExpression[270,289] operator="="
          left: Identifier[270,271] name="a"
          right: ConditionalExpression[274,289]
            test: AwaitExpression[274,281]
              argument: Literal[280,281] value=1 raw="1"
            consequent: Literal[284,285] value=1 raw="1"
            alternate: Literal[288,289] value=1 raw="1"
      body[1]: ExpressionStatement[293,315]
        expression: AssignmentExpression[293,314] operator="="
          left: Identifier[293,294] name="a"
          right: ConditionalExpression[297,314]
            test: AwaitExpression[298,305]
              argument: Literal[304,305] value=1 raw="1"
            consequent: Literal[309,310] value=1 raw="1"
            alternate: Literal[313,314] value=1 raw="1"
      body[2]: ExpressionStatement[318,344]
        expression: AssignmentExpression[318,343] operator="="
          left: Identifier[318,319] name="a"
          right: ConditionalExpression[322,343]
            test: Literal[322,323] value=1 raw="1"
            consequent: AwaitExpression[326,333]
              argument: Literal[332,333] value=1 raw="1"
            alternate: AwaitExpression[336,343]
              argument: Literal[342,343] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function* f1() {
  a = (yield) ? 1 : 1;
  a = yield 1 ? 1 : 1;
  a = (yield 1) ? 1 : 1;
  a = 1 ? yield : yield;
  a = 1 ? yield 1 : yield 1;
}

function* f2() {
  a = yield* 1 ? 1 : 1;
  a = (yield* 1) ? 1 : 1;
  a = 1 ? yield* 1 : yield* 1;
}

async function f3() {
  a = await 1 ? 1 : 1;
  a = await 1 ? 1 : 1;
  a = 1 ? await 1 : await 1;
}
```

## prints {"mode":"minify"}: code

```
function*f1(){a=(yield)?1:1;a=yield 1?1:1;a=(yield 1)?1:1;a=1?yield:yield;a=1?yield 1:yield 1}function*f2(){a=yield*1?1:1;a=(yield*1)?1:1;a=1?yield*1:yield*1}async function f3(){a=await 1?1:1;a=await 1?1:1;a=1?await 1:await 1}
```

## prints {"mode":"copy"}: code

```
function* f1() {
  a = (yield) ? 1 : 1;
  a = yield 1 ? 1 : 1;
  a = (yield 1) ? 1 : 1;
  a = 1 ? yield : yield;
  a = 1 ? yield 1 : yield 1;
}

function* f2() {
  a = yield* 1 ? 1 : 1;
  a = (yield* 1) ? 1 : 1;
  a = 1 ? yield* 1 : yield* 1;
}

async function f3() {
  a = await 1 ? 1 : 1;
  a = (await 1) ? 1 : 1;
  a = 1 ? await 1 : await 1;
}

```
