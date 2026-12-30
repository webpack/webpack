## blanks: code

```
a ? b ? ({ m() {} }) : c => d : e;
a ? b ? ({ get m() { return 1; } }) : c => d : e;
a ? b ? ({ [m]() {} }) : c => d : e;
a ? b ? ({ ...f, m() {} }) : c => d : e;
a ? b ? ({ x: { m() {} } }) : c => d : e;
a ? b ? (x, { m() {} }) : c => d : e;
a ? b ? ([{ m() {} }, ...f]) : c => d : e;
a ? b ? (x, 1) : (c) => d : e;
a ? ({ b })    => d : e;
a ? ({ b: { c }, "d": f = 1, [g]: h, ...i })    => k : l;
a ? ([b = 1, , [c], ...d])    => f : g;
a ? (b = 1, c    = [1, 2], e    , ...g     )    => b : j;
a ? (b = /[)]/)    => d : e;
a ? ()    => c : d;
a ? b ? (async (c) => c) : (c) => d : e;

```

## writes TypeScript's nodes: tree

```
Program[0,588] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: ConditionalExpression[0,33]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,29]
        test: Identifier[4,5] name="b"
        consequent: ObjectExpression[9,19]
          properties: Property[11,17] method kind="init"
            key: Identifier[11,12] name="m"
            value: FunctionExpression[12,17]
              body: BlockStatement[15,17]
        alternate: ArrowFunctionExpression[23,29] expression
          params: Identifier[23,24] name="c"
          body: Identifier[28,29] name="d"
      alternate: Identifier[32,33] name="e"
  body[1]: ExpressionStatement[35,84]
    expression: ConditionalExpression[35,83]
      test: Identifier[35,36] name="a"
      consequent: ConditionalExpression[39,79]
        test: Identifier[39,40] name="b"
        consequent: ObjectExpression[44,69]
          properties: Property[46,67] kind="get"
            key: Identifier[50,51] name="m"
            value: FunctionExpression[51,67]
              body: BlockStatement[54,67]
                body: ReturnStatement[56,65]
                  argument: Literal[63,64] value=1 raw="1"
        alternate: ArrowFunctionExpression[73,79] expression
          params: Identifier[73,74] name="c"
          body: Identifier[78,79] name="d"
      alternate: Identifier[82,83] name="e"
  body[2]: ExpressionStatement[85,121]
    expression: ConditionalExpression[85,120]
      test: Identifier[85,86] name="a"
      consequent: ConditionalExpression[89,116]
        test: Identifier[89,90] name="b"
        consequent: ObjectExpression[94,106]
          properties: Property[96,104] computed method kind="init"
            key: Identifier[97,98] name="m"
            value: FunctionExpression[99,104]
              body: BlockStatement[102,104]
        alternate: ArrowFunctionExpression[110,116] expression
          params: Identifier[110,111] name="c"
          body: Identifier[115,116] name="d"
      alternate: Identifier[119,120] name="e"
  body[3]: ExpressionStatement[122,162]
    expression: ConditionalExpression[122,161]
      test: Identifier[122,123] name="a"
      consequent: ConditionalExpression[126,157]
        test: Identifier[126,127] name="b"
        consequent: ObjectExpression[131,147]
          properties[0]: SpreadElement[133,137]
            argument: Identifier[136,137] name="f"
          properties[1]: Property[139,145] method kind="init"
            key: Identifier[139,140] name="m"
            value: FunctionExpression[140,145]
              body: BlockStatement[143,145]
        alternate: ArrowFunctionExpression[151,157] expression
          params: Identifier[151,152] name="c"
          body: Identifier[156,157] name="d"
      alternate: Identifier[160,161] name="e"
  body[4]: ExpressionStatement[163,204]
    expression: ConditionalExpression[163,203]
      test: Identifier[163,164] name="a"
      consequent: ConditionalExpression[167,199]
        test: Identifier[167,168] name="b"
        consequent: ObjectExpression[172,189]
          properties: Property[174,187] kind="init"
            key: Identifier[174,175] name="x"
            value: ObjectExpression[177,187]
              properties: Property[179,185] method kind="init"
                key: Identifier[179,180] name="m"
                value: FunctionExpression[180,185]
                  body: BlockStatement[183,185]
        alternate: ArrowFunctionExpression[193,199] expression
          params: Identifier[193,194] name="c"
          body: Identifier[198,199] name="d"
      alternate: Identifier[202,203] name="e"
  body[5]: ExpressionStatement[205,242]
    expression: ConditionalExpression[205,241]
      test: Identifier[205,206] name="a"
      consequent: ConditionalExpression[209,237]
        test: Identifier[209,210] name="b"
        consequent: SequenceExpression[214,227]
          expressions[0]: Identifier[214,215] name="x"
          expressions[1]: ObjectExpression[217,227]
            properties: Property[219,225] method kind="init"
              key: Identifier[219,220] name="m"
              value: FunctionExpression[220,225]
                body: BlockStatement[223,225]
        alternate: ArrowFunctionExpression[231,237] expression
          params: Identifier[231,232] name="c"
          body: Identifier[236,237] name="d"
      alternate: Identifier[240,241] name="e"
  body[6]: ExpressionStatement[243,285]
    expression: ConditionalExpression[243,284]
      test: Identifier[243,244] name="a"
      consequent: ConditionalExpression[247,280]
        test: Identifier[247,248] name="b"
        consequent: ArrayExpression[252,270]
          elements[0]: ObjectExpression[253,263]
            properties: Property[255,261] method kind="init"
              key: Identifier[255,256] name="m"
              value: FunctionExpression[256,261]
                body: BlockStatement[259,261]
          elements[1]: SpreadElement[265,269]
            argument: Identifier[268,269] name="f"
        alternate: ArrowFunctionExpression[274,280] expression
          params: Identifier[274,275] name="c"
          body: Identifier[279,280] name="d"
      alternate: Identifier[283,284] name="e"
  body[7]: ExpressionStatement[286,316]
    expression: ConditionalExpression[286,315]
      test: Identifier[286,287] name="a"
      consequent: ConditionalExpression[290,311]
        test: Identifier[290,291] name="b"
        consequent: SequenceExpression[295,299]
          expressions[0]: Identifier[295,296] name="x"
          expressions[1]: Literal[298,299] value=1 raw="1"
        alternate: ArrowFunctionExpression[303,311] expression
          params: Identifier[304,305] name="c"
          body: Identifier[310,311] name="d"
      alternate: Identifier[314,315] name="e"
  body[8]: ExpressionStatement[317,341]
    expression: ConditionalExpression[317,340]
      test: Identifier[317,318] name="a"
      consequent: ArrowFunctionExpression[321,336] expression
        params: ObjectPattern[322,327]
          properties: Property[324,325] shorthand kind="init"
            key: Identifier[324,325] name="b"
            value: Identifier[324,325] name="b"
        returnType: TSTypeAnnotation[328,331]
          typeAnnotation: TSTypeReference[330,331]
            typeName: Identifier[330,331] name="c"
        body: Identifier[335,336] name="d"
      alternate: Identifier[339,340] name="e"
  body[9]: ExpressionStatement[342,399]
    expression: ConditionalExpression[342,398]
      test: Identifier[342,343] name="a"
      consequent: ArrowFunctionExpression[346,394] expression
        params: ObjectPattern[347,385]
          properties[0]: Property[349,357] kind="init"
            key: Identifier[349,350] name="b"
            value: ObjectPattern[352,357]
              properties: Property[354,355] shorthand kind="init"
                key: Identifier[354,355] name="c"
                value: Identifier[354,355] name="c"
          properties[1]: Property[359,369] kind="init"
            key: Literal[359,362] value="d" raw="\"d\""
            value: AssignmentPattern[364,369]
              left: Identifier[364,365] name="f"
              right: Literal[368,369] value=1 raw="1"
          properties[2]: Property[371,377] computed kind="init"
            key: Identifier[372,373] name="g"
            value: Identifier[376,377] name="h"
          properties[3]: RestElement[379,383]
            argument: Identifier[382,383] name="i"
        returnType: TSTypeAnnotation[386,389]
          typeAnnotation: TSTypeReference[388,389]
            typeName: Identifier[388,389] name="j"
        body: Identifier[393,394] name="k"
      alternate: Identifier[397,398] name="l"
  body[10]: ExpressionStatement[400,439]
    expression: ConditionalExpression[400,438]
      test: Identifier[400,401] name="a"
      consequent: ArrowFunctionExpression[404,434] expression
        params: ArrayPattern[405,425]
          elements[0]: AssignmentPattern[406,411]
            left: Identifier[406,407] name="b"
            right: Literal[410,411] value=1 raw="1"
          elements[1]: null
          elements[2]: ArrayPattern[415,418]
            elements: Identifier[416,417] name="c"
          elements[3]: RestElement[420,424]
            argument: Identifier[423,424] name="d"
        returnType: TSTypeAnnotation[426,429]
          typeAnnotation: TSTypeReference[428,429]
            typeName: Identifier[428,429] name="e"
        body: Identifier[433,434] name="f"
      alternate: Identifier[437,438] name="g"
  body[11]: ExpressionStatement[440,497]
    expression: ConditionalExpression[440,496]
      test: Identifier[440,441] name="a"
      consequent: ArrowFunctionExpression[444,492] expression
        params[0]: AssignmentPattern[445,450]
          left: Identifier[445,446] name="b"
          right: Literal[449,450] value=1 raw="1"
        params[1]: AssignmentPattern[452,465]
          left: Identifier[452,456] name="c"
            typeAnnotation: TSTypeAnnotation[453,456]
              typeAnnotation: TSTypeReference[455,456]
                typeName: Identifier[455,456] name="d"
          right: ArrayExpression[459,465]
            elements[0]: Literal[460,461] value=1 raw="1"
            elements[1]: Literal[463,464] value=2 raw="2"
        params[2]: Identifier[467,472] name="e" optional
          typeAnnotation: TSTypeAnnotation[469,472]
            typeAnnotation: TSTypeReference[471,472]
              typeName: Identifier[471,472] name="f"
        params[3]: RestElement[474,483]
          argument: Identifier[477,478] name="g"
          typeAnnotation: TSTypeAnnotation[478,483]
            typeAnnotation: TSArrayType[480,483]
              elementType: TSTypeReference[480,481]
                typeName: Identifier[480,481] name="h"
        returnType: TSTypeAnnotation[484,487]
          typeAnnotation: TSTypeReference[486,487]
            typeName: Identifier[486,487] name="i"
        body: Identifier[491,492] name="b"
      alternate: Identifier[495,496] name="j"
  body[12]: ExpressionStatement[498,526]
    expression: ConditionalExpression[498,525]
      test: Identifier[498,499] name="a"
      consequent: ArrowFunctionExpression[502,521] expression
        params: AssignmentPattern[503,512]
          left: Identifier[503,504] name="b"
          right: Literal[507,512] raw="/[)]/"
        returnType: TSTypeAnnotation[513,516]
          typeAnnotation: TSTypeReference[515,516]
            typeName: Identifier[515,516] name="c"
        body: Identifier[520,521] name="d"
      alternate: Identifier[524,525] name="e"
  body[13]: ExpressionStatement[527,546]
    expression: ConditionalExpression[527,545]
      test: Identifier[527,528] name="a"
      consequent: ArrowFunctionExpression[531,541] expression
        returnType: TSTypeAnnotation[533,536]
          typeAnnotation: TSTypeReference[535,536]
            typeName: Identifier[535,536] name="b"
        body: Identifier[540,541] name="c"
      alternate: Identifier[544,545] name="d"
  body[14]: ExpressionStatement[547,587]
    expression: ConditionalExpression[547,586]
      test: Identifier[547,548] name="a"
      consequent: ConditionalExpression[551,582]
        test: Identifier[551,552] name="b"
        consequent: ArrowFunctionExpression[556,570] expression async
          params: Identifier[563,564] name="c"
          body: Identifier[569,570] name="c"
        alternate: ArrowFunctionExpression[574,582] expression
          params: Identifier[575,576] name="c"
          body: Identifier[581,582] name="d"
      alternate: Identifier[585,586] name="e"
```

## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] ?[6,7] ([8,9] {[9,10] name[11,12] ([12,13] )[13,14] {[15,16] }[16,17] }[18,19] )[19,20] :[21,22] name[23,24] =>[25,27] name[28,29] :[30,31] name[32,33] ;[33,34] name[35,36] ?[37,38] name[39,40] ?[41,42] ([43,44] {[44,45] name[46,49] name[50,51] ([51,52] )[52,53] {[54,55] return[56,62] num[63,64] ;[64,65] }[66,67] }[68,69] )[69,70] :[71,72] name[73,74] =>[75,77] name[78,79] :[80,81] name[82,83] ;[83,84] name[85,86] ?[87,88] name[89,90] ?[91,92] ([93,94] {[94,95] [[96,97] name[97,98] ][98,99] ([99,100] )[100,101] {[102,103] }[103,104] }[105,106] )[106,107] :[108,109] name[110,111] =>[112,114] name[115,116] :[117,118] name[119,120] ;[120,121] name[122,123] ?[124,125] name[126,127] ?[128,129] ([130,131] {[131,132] ...[133,136] name[136,137] ,[137,138] name[139,140] ([140,141] )[141,142] {[143,144] }[144,145] }[146,147] )[147,148] :[149,150] name[151,152] =>[153,155] name[156,157] :[158,159] name[160,161] ;[161,162] name[163,164] ?[165,166] name[167,168] ?[169,170] ([171,172] {[172,173] name[174,175] :[175,176] {[177,178] name[179,180] ([180,181] )[181,182] {[183,184] }[184,185] }[186,187] }[188,189] )[189,190] :[191,192] name[193,194] =>[195,197] name[198,199] :[200,201] name[202,203] ;[203,204] name[205,206] ?[207,208] name[209,210] ?[211,212] ([213,214] name[214,215] ,[215,216] {[217,218] name[219,220] ([220,221] )[221,222] {[223,224] }[224,225] }[226,227] )[227,228] :[229,230] name[231,232] =>[233,235] name[236,237] :[238,239] name[240,241] ;[241,242] name[243,244] ?[245,246] name[247,248] ?[249,250] ([251,252] [[252,253] {[253,254] name[255,256] ([256,257] )[257,258] {[259,260] }[260,261] }[262,263] ,[263,264] ...[265,268] name[268,269] ][269,270] )[270,271] :[272,273] name[274,275] =>[276,278] name[279,280] :[281,282] name[283,284] ;[284,285] name[286,287] ?[288,289] name[290,291] ?[292,293] ([294,295] name[295,296] ,[296,297] num[298,299] )[299,300] :[301,302] ([303,304] name[304,305] )[305,306] =>[307,309] name[310,311] :[312,313] name[314,315] ;[315,316] name[317,318] ?[319,320] ([321,322] {[322,323] name[324,325] }[326,327] )[327,328] =>[332,334] name[335,336] :[337,338] name[339,340] ;[340,341] name[342,343] ?[344,345] ([346,347] {[347,348] name[349,350] :[350,351] {[352,353] name[354,355] }[356,357] ,[357,358] string[359,362|360,361]="d" :[362,363] name[364,365] =[366,367] num[368,369] ,[369,370] [[371,372] name[372,373] ][373,374] :[374,375] name[376,377] ,[377,378] ...[379,382] name[382,383] }[384,385] )[385,386] =>[390,392] name[393,394] :[395,396] name[397,398] ;[398,399] name[400,401] ?[402,403] ([404,405] [[405,406] name[406,407] =[408,409] num[410,411] ,[411,412] ,[413,414] [[415,416] name[416,417] ][417,418] ,[418,419] ...[420,423] name[423,424] ][424,425] )[425,426] =>[430,432] name[433,434] :[435,436] name[437,438] ;[438,439] name[440,441] ?[442,443] ([444,445] name[445,446] =[447,448] num[449,450] ,[450,451] name[452,453] =[457,458] [[459,460] num[460,461] ,[461,462] num[463,464] ][464,465] ,[465,466] name[467,468] ,[472,473] ...[474,477] name[477,478] )[483,484] =>[488,490] name[491,492] :[493,494] name[495,496] ;[496,497] name[498,499] ?[500,501] ([502,503] name[503,504] =[505,506] regexp[507,512|508,511]=/[)]/ )[512,513] =>[517,519] name[520,521] :[522,523] name[524,525] ;[525,526] name[527,528] ?[529,530] ([531,532] )[532,533] =>[537,539] name[540,541] :[542,543] name[544,545] ;[545,546] name[547,548] ?[549,550] name[551,552] ?[553,554] ([555,556] name[556,561] ([562,563] name[563,564] )[564,565] =>[566,568] name[569,570] )[570,571] :[572,573] ([574,575] name[575,576] )[576,577] =>[578,580] name[581,582] :[583,584] name[585,586] ;[586,587] end=588
```

## parses: tree

```
Program[0,588] sourceType="module"
  body[0]: ExpressionStatement[0,34]
    expression: ConditionalExpression[0,33]
      test: Identifier[0,1] name="a"
      consequent: ConditionalExpression[4,29]
        test: Identifier[4,5] name="b"
        consequent: ObjectExpression[9,19]
          properties: Property[11,17] method kind="init"
            key: Identifier[11,12] name="m"
            value: FunctionExpression[12,17]
              body: BlockStatement[15,17]
        alternate: ArrowFunctionExpression[23,29] expression
          params: Identifier[23,24] name="c"
          body: Identifier[28,29] name="d"
      alternate: Identifier[32,33] name="e"
  body[1]: ExpressionStatement[35,84]
    expression: ConditionalExpression[35,83]
      test: Identifier[35,36] name="a"
      consequent: ConditionalExpression[39,79]
        test: Identifier[39,40] name="b"
        consequent: ObjectExpression[44,69]
          properties: Property[46,67] kind="get"
            key: Identifier[50,51] name="m"
            value: FunctionExpression[51,67]
              body: BlockStatement[54,67]
                body: ReturnStatement[56,65]
                  argument: Literal[63,64] value=1 raw="1"
        alternate: ArrowFunctionExpression[73,79] expression
          params: Identifier[73,74] name="c"
          body: Identifier[78,79] name="d"
      alternate: Identifier[82,83] name="e"
  body[2]: ExpressionStatement[85,121]
    expression: ConditionalExpression[85,120]
      test: Identifier[85,86] name="a"
      consequent: ConditionalExpression[89,116]
        test: Identifier[89,90] name="b"
        consequent: ObjectExpression[94,106]
          properties: Property[96,104] computed method kind="init"
            key: Identifier[97,98] name="m"
            value: FunctionExpression[99,104]
              body: BlockStatement[102,104]
        alternate: ArrowFunctionExpression[110,116] expression
          params: Identifier[110,111] name="c"
          body: Identifier[115,116] name="d"
      alternate: Identifier[119,120] name="e"
  body[3]: ExpressionStatement[122,162]
    expression: ConditionalExpression[122,161]
      test: Identifier[122,123] name="a"
      consequent: ConditionalExpression[126,157]
        test: Identifier[126,127] name="b"
        consequent: ObjectExpression[131,147]
          properties[0]: SpreadElement[133,137]
            argument: Identifier[136,137] name="f"
          properties[1]: Property[139,145] method kind="init"
            key: Identifier[139,140] name="m"
            value: FunctionExpression[140,145]
              body: BlockStatement[143,145]
        alternate: ArrowFunctionExpression[151,157] expression
          params: Identifier[151,152] name="c"
          body: Identifier[156,157] name="d"
      alternate: Identifier[160,161] name="e"
  body[4]: ExpressionStatement[163,204]
    expression: ConditionalExpression[163,203]
      test: Identifier[163,164] name="a"
      consequent: ConditionalExpression[167,199]
        test: Identifier[167,168] name="b"
        consequent: ObjectExpression[172,189]
          properties: Property[174,187] kind="init"
            key: Identifier[174,175] name="x"
            value: ObjectExpression[177,187]
              properties: Property[179,185] method kind="init"
                key: Identifier[179,180] name="m"
                value: FunctionExpression[180,185]
                  body: BlockStatement[183,185]
        alternate: ArrowFunctionExpression[193,199] expression
          params: Identifier[193,194] name="c"
          body: Identifier[198,199] name="d"
      alternate: Identifier[202,203] name="e"
  body[5]: ExpressionStatement[205,242]
    expression: ConditionalExpression[205,241]
      test: Identifier[205,206] name="a"
      consequent: ConditionalExpression[209,237]
        test: Identifier[209,210] name="b"
        consequent: SequenceExpression[214,227]
          expressions[0]: Identifier[214,215] name="x"
          expressions[1]: ObjectExpression[217,227]
            properties: Property[219,225] method kind="init"
              key: Identifier[219,220] name="m"
              value: FunctionExpression[220,225]
                body: BlockStatement[223,225]
        alternate: ArrowFunctionExpression[231,237] expression
          params: Identifier[231,232] name="c"
          body: Identifier[236,237] name="d"
      alternate: Identifier[240,241] name="e"
  body[6]: ExpressionStatement[243,285]
    expression: ConditionalExpression[243,284]
      test: Identifier[243,244] name="a"
      consequent: ConditionalExpression[247,280]
        test: Identifier[247,248] name="b"
        consequent: ArrayExpression[252,270]
          elements[0]: ObjectExpression[253,263]
            properties: Property[255,261] method kind="init"
              key: Identifier[255,256] name="m"
              value: FunctionExpression[256,261]
                body: BlockStatement[259,261]
          elements[1]: SpreadElement[265,269]
            argument: Identifier[268,269] name="f"
        alternate: ArrowFunctionExpression[274,280] expression
          params: Identifier[274,275] name="c"
          body: Identifier[279,280] name="d"
      alternate: Identifier[283,284] name="e"
  body[7]: ExpressionStatement[286,316]
    expression: ConditionalExpression[286,315]
      test: Identifier[286,287] name="a"
      consequent: ConditionalExpression[290,311]
        test: Identifier[290,291] name="b"
        consequent: SequenceExpression[295,299]
          expressions[0]: Identifier[295,296] name="x"
          expressions[1]: Literal[298,299] value=1 raw="1"
        alternate: ArrowFunctionExpression[303,311] expression
          params: Identifier[304,305] name="c"
          body: Identifier[310,311] name="d"
      alternate: Identifier[314,315] name="e"
  body[8]: ExpressionStatement[317,341]
    expression: ConditionalExpression[317,340]
      test: Identifier[317,318] name="a"
      consequent: ArrowFunctionExpression[321,336] expression
        params: ObjectPattern[322,327]
          properties: Property[324,325] shorthand kind="init"
            key: Identifier[324,325] name="b"
            value: Identifier[324,325] name="b"
        body: Identifier[335,336] name="d"
      alternate: Identifier[339,340] name="e"
  body[9]: ExpressionStatement[342,399]
    expression: ConditionalExpression[342,398]
      test: Identifier[342,343] name="a"
      consequent: ArrowFunctionExpression[346,394] expression
        params: ObjectPattern[347,385]
          properties[0]: Property[349,357] kind="init"
            key: Identifier[349,350] name="b"
            value: ObjectPattern[352,357]
              properties: Property[354,355] shorthand kind="init"
                key: Identifier[354,355] name="c"
                value: Identifier[354,355] name="c"
          properties[1]: Property[359,369] kind="init"
            key: Literal[359,362] value="d" raw="\"d\""
            value: AssignmentPattern[364,369]
              left: Identifier[364,365] name="f"
              right: Literal[368,369] value=1 raw="1"
          properties[2]: Property[371,377] computed kind="init"
            key: Identifier[372,373] name="g"
            value: Identifier[376,377] name="h"
          properties[3]: RestElement[379,383]
            argument: Identifier[382,383] name="i"
        body: Identifier[393,394] name="k"
      alternate: Identifier[397,398] name="l"
  body[10]: ExpressionStatement[400,439]
    expression: ConditionalExpression[400,438]
      test: Identifier[400,401] name="a"
      consequent: ArrowFunctionExpression[404,434] expression
        params: ArrayPattern[405,425]
          elements[0]: AssignmentPattern[406,411]
            left: Identifier[406,407] name="b"
            right: Literal[410,411] value=1 raw="1"
          elements[1]: null
          elements[2]: ArrayPattern[415,418]
            elements: Identifier[416,417] name="c"
          elements[3]: RestElement[420,424]
            argument: Identifier[423,424] name="d"
        body: Identifier[433,434] name="f"
      alternate: Identifier[437,438] name="g"
  body[11]: ExpressionStatement[440,497]
    expression: ConditionalExpression[440,496]
      test: Identifier[440,441] name="a"
      consequent: ArrowFunctionExpression[444,492] expression
        params[0]: AssignmentPattern[445,450]
          left: Identifier[445,446] name="b"
          right: Literal[449,450] value=1 raw="1"
        params[1]: AssignmentPattern[452,465]
          left: Identifier[452,453] name="c"
          right: ArrayExpression[459,465]
            elements[0]: Literal[460,461] value=1 raw="1"
            elements[1]: Literal[463,464] value=2 raw="2"
        params[2]: Identifier[467,468] name="e"
        params[3]: RestElement[474,478]
          argument: Identifier[477,478] name="g"
        body: Identifier[491,492] name="b"
      alternate: Identifier[495,496] name="j"
  body[12]: ExpressionStatement[498,526]
    expression: ConditionalExpression[498,525]
      test: Identifier[498,499] name="a"
      consequent: ArrowFunctionExpression[502,521] expression
        params: AssignmentPattern[503,512]
          left: Identifier[503,504] name="b"
          right: Literal[507,512] raw="/[)]/"
        body: Identifier[520,521] name="d"
      alternate: Identifier[524,525] name="e"
  body[13]: ExpressionStatement[527,546]
    expression: ConditionalExpression[527,545]
      test: Identifier[527,528] name="a"
      consequent: ArrowFunctionExpression[531,541] expression
        body: Identifier[540,541] name="c"
      alternate: Identifier[544,545] name="d"
  body[14]: ExpressionStatement[547,587]
    expression: ConditionalExpression[547,586]
      test: Identifier[547,548] name="a"
      consequent: ConditionalExpression[551,582]
        test: Identifier[551,552] name="b"
        consequent: ArrowFunctionExpression[556,570] expression async
          params: Identifier[563,564] name="c"
          body: Identifier[569,570] name="c"
        alternate: ArrowFunctionExpression[574,582] expression
          params: Identifier[575,576] name="c"
          body: Identifier[581,582] name="d"
      alternate: Identifier[585,586] name="e"
```

## prints {"mode":"beautify"}: code

```
a ? b ? { m() {} } : (c) => d : e;
a ? b ? {
  get m() {
    return 1;
  },
} : (c) => d : e;
a ? b ? { [m]() {} } : (c) => d : e;
a ? b ? { ...f, m() {} } : (c) => d : e;
a ? b ? { x: { m() {} } } : (c) => d : e;
a ? b ? (x, { m() {} }) : (c) => d : e;
a ? b ? [{ m() {} }, ...f] : (c) => d : e;
a ? b ? (x, 1) : (c) => d : e;
a ? ({ b }) => d : e;
a ? ({ b: { c }, d: f = 1, [g]: h, ...i }) => k : l;
a ? ([b = 1, , [c], ...d]) => f : g;
a ? (b = 1, c = [1, 2], e, ...g) => b : j;
a ? (b = /[)]/) => d : e;
a ? () => c : d;
a ? b ? async (c) => c : (c) => d : e;
```

## prints {"mode":"minify"}: code

```
a?b?{m(){}}:c=>d:e;a?b?{get m(){return 1}}:c=>d:e;a?b?{[m](){}}:c=>d:e;a?b?{...f,m(){}}:c=>d:e;a?b?{x:{m(){}}}:c=>d:e;a?b?(x,{m(){}}):c=>d:e;a?b?[{m(){}},...f]:c=>d:e;a?b?(x,1):c=>d:e;a?({b})=>d:e;a?({b:{c},d:f=1,[g]:h,...i})=>k:l;a?([b=1,,[c],...d])=>f:g;a?(b=1,c=[1,2],e,...g)=>b:j;a?(b=/[)]/)=>d:e;a?()=>c:d;a?b?async c=>c:c=>d:e;
```

## prints {"mode":"copy"}: code

```
a ? b ? ({ m() {} }) : c => d : e;
a ? b ? ({ get m() { return 1; } }) : c => d : e;
a ? b ? ({ [m]() {} }) : c => d : e;
a ? b ? ({ ...f, m() {} }) : c => d : e;
a ? b ? ({ x: { m() {} } }) : c => d : e;
a ? b ? (x, { m() {} }) : c => d : e;
a ? b ? ([{ m() {} }, ...f]) : c => d : e;
a ? b ? (x, 1) : (c) => d : e;
a ? ({ b })    => d : e;
a ? ({ b: { c }, "d": f = 1, [g]: h, ...i })    => k : l;
a ? ([b = 1, , [c], ...d])    => f : g;
a ? (b = 1, c    = [1, 2], e    , ...g     )    => b : j;
a ? (b = /[)]/)    => d : e;
a ? ()    => c : d;
a ? b ? (async (c) => c) : (c) => d : e;

```

## prints {"typescript":true,"mode":"beautify"}: code

```
a ? b ? { m() {} } : (c) => d : e;
a ? b ? {
  get m() {
    return 1;
  },
} : (c) => d : e;
a ? b ? { [m]() {} } : (c) => d : e;
a ? b ? { ...f, m() {} } : (c) => d : e;
a ? b ? { x: { m() {} } } : (c) => d : e;
a ? b ? (x, { m() {} }) : (c) => d : e;
a ? b ? [{ m() {} }, ...f] : (c) => d : e;
a ? b ? (x, 1) : (c) => d : e;
a ? ({ b }): c => d : e;
a ? ({ b: { c }, d: f = 1, [g]: h, ...i }): j => k : l;
a ? ([b = 1, , [c], ...d]): e => f : g;
a ? (b = 1, c: d = [1, 2], e?: f, ...g: h[]): i => b : j;
a ? (b = /[)]/): c => d : e;
a ? (): b => c : d;
a ? b ? async (c) => c : (c) => d : e;
```

## prints {"typescript":true,"mode":"minify"}: code

```
a?b?{m(){}}:(c)=>d:e;a?b?{get m(){return 1}}:(c)=>d:e;a?b?{[m](){}}:(c)=>d:e;a?b?{...f,m(){}}:(c)=>d:e;a?b?{x:{m(){}}}:(c)=>d:e;a?b?(x,{m(){}}):(c)=>d:e;a?b?[{m(){}},...f]:(c)=>d:e;a?b?(x,1):(c)=>d:e;a?({b}):c=>d:e;a?({b:{c},d:f=1,[g]:h,...i}):j=>k:l;a?([b=1,,[c],...d]):e=>f:g;a?(b=1,c:d=[1,2],e?:f,...g:h[]):i=>b:j;a?(b=/[)]/):c=>d:e;a?():b=>c:d;a?b?async(c)=>c:(c)=>d:e;
```
