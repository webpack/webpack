## tokenizes: tokens

```
comment[0,117|2,117|0,2]// for[119,122] ([123,124] var[124,127] name[128,129] =[130,131] ([132,133] name[133,134] in[135,137] name[138,139] )[139,140] in[141,143] {[144,145] }[145,146] )[146,147] ;[147,148] for[149,152] ([153,154] var[154,157] name[158,159] =[160,161] num[162,163] ||[164,166] ([167,168] name[168,169] in[170,172] name[173,174] )[174,175] in[176,178] {[179,180] }[180,181] )[181,182] ;[182,183] for[184,187] ([188,189] var[189,192] name[193,194] =[195,196] num[197,198] +/-[199,200] ([201,202] num[202,203] ||[204,206] ([207,208] name[208,209] in[210,212] name[213,214] )[214,215] )[215,216] in[217,219] {[220,221] }[221,222] )[222,223] ;[223,224] for[225,228] ([229,230] var[230,233] name[234,235] =[236,237] ([238,239] ([239,240] )[240,241] =>[242,244] name[245,246] in[247,249] name[250,251] )[251,252] in[253,255] {[256,257] }[257,258] )[258,259] ;[259,260] for[261,264] ([265,266] var[266,269] name[270,271] =[272,273] num[274,275] ||[276,278] ([279,280] ([280,281] )[281,282] =>[283,285] name[286,287] in[288,290] name[291,292] )[292,293] in[294,296] {[297,298] }[298,299] )[299,300] ;[300,301] for[302,305] ([306,307] var[307,310] name[311,312] =[313,314] ([315,316] ([316,317] )[317,318] =>[319,321] {[322,323] name[324,325] in[326,328] name[329,330] ;[330,331] }[332,333] )[333,334] in[335,337] {[338,339] }[339,340] )[340,341] ;[341,342] for[343,346] ([347,348] var[348,351] name[352,353] =[354,355] [[356,357] name[357,358] in[359,361] name[362,363] ][363,364] in[365,367] {[368,369] }[369,370] )[370,371] ;[371,372] for[373,376] ([377,378] var[378,381] name[382,383] =[384,385] {[386,387] name[387,388] :[388,389] name[390,391] in[392,394] name[395,396] }[396,397] in[398,400] {[401,402] }[402,403] )[403,404] ;[404,405] for[406,409] ([410,411] var[411,414] name[415,416] =[417,418] ([419,420] name[420,421] =[422,423] name[424,425] in[426,428] name[429,430] )[430,431] =>[432,434] {[435,436] }[436,437] in[438,440] {[441,442] }[442,443] )[443,444] ;[444,445] for[446,449] ([450,451] var[451,454] name[455,456] =[457,458] class[459,464] extends[465,472] ([473,474] name[474,475] in[476,478] name[479,480] )[480,481] {[482,483] }[483,484] in[485,487] {[488,489] }[489,490] )[490,491] ;[491,492] for[493,496] ([497,498] var[498,501] name[502,503] =[504,505] function[506,514] ([515,516] name[516,517] =[518,519] name[520,521] in[522,524] name[525,526] )[526,527] {[528,529] }[529,530] in[531,533] {[534,535] }[535,536] )[536,537] ;[537,538] end=539
```

## parses: tree

```
Program[0,539] sourceType="script"
  body[0]: ForInStatement[119,148]
    left: VariableDeclaration[124,140] kind="var"
      declarations: VariableDeclarator[128,140]
        id: Identifier[128,129] name="a"
        init: BinaryExpression[133,139] operator="in"
          left: Identifier[133,134] name="b"
          right: Identifier[138,139] name="c"
    right: ObjectExpression[144,146]
    body: EmptyStatement[147,148]
  body[1]: ForInStatement[149,183]
    left: VariableDeclaration[154,175] kind="var"
      declarations: VariableDeclarator[158,175]
        id: Identifier[158,159] name="a"
        init: LogicalExpression[162,175] operator="||"
          left: Literal[162,163] value=1 raw="1"
          right: BinaryExpression[168,174] operator="in"
            left: Identifier[168,169] name="b"
            right: Identifier[173,174] name="c"
    right: ObjectExpression[179,181]
    body: EmptyStatement[182,183]
  body[2]: ForInStatement[184,224]
    left: VariableDeclaration[189,216] kind="var"
      declarations: VariableDeclarator[193,216]
        id: Identifier[193,194] name="a"
        init: BinaryExpression[197,216] operator="+"
          left: Literal[197,198] value=1 raw="1"
          right: LogicalExpression[202,215] operator="||"
            left: Literal[202,203] value=2 raw="2"
            right: BinaryExpression[208,214] operator="in"
              left: Identifier[208,209] name="b"
              right: Identifier[213,214] name="c"
    right: ObjectExpression[220,222]
    body: EmptyStatement[223,224]
  body[3]: ForInStatement[225,260]
    left: VariableDeclaration[230,252] kind="var"
      declarations: VariableDeclarator[234,252]
        id: Identifier[234,235] name="a"
        init: ArrowFunctionExpression[239,251] expression
          body: BinaryExpression[245,251] operator="in"
            left: Identifier[245,246] name="b"
            right: Identifier[250,251] name="c"
    right: ObjectExpression[256,258]
    body: EmptyStatement[259,260]
  body[4]: ForInStatement[261,301]
    left: VariableDeclaration[266,293] kind="var"
      declarations: VariableDeclarator[270,293]
        id: Identifier[270,271] name="a"
        init: LogicalExpression[274,293] operator="||"
          left: Literal[274,275] value=1 raw="1"
          right: ArrowFunctionExpression[280,292] expression
            body: BinaryExpression[286,292] operator="in"
              left: Identifier[286,287] name="b"
              right: Identifier[291,292] name="c"
    right: ObjectExpression[297,299]
    body: EmptyStatement[300,301]
  body[5]: ForInStatement[302,342]
    left: VariableDeclaration[307,334] kind="var"
      declarations: VariableDeclarator[311,334]
        id: Identifier[311,312] name="a"
        init: ArrowFunctionExpression[316,333]
          body: BlockStatement[322,333]
            body: ExpressionStatement[324,331]
              expression: BinaryExpression[324,330] operator="in"
                left: Identifier[324,325] name="b"
                right: Identifier[329,330] name="c"
    right: ObjectExpression[338,340]
    body: EmptyStatement[341,342]
  body[6]: ForInStatement[343,372]
    left: VariableDeclaration[348,364] kind="var"
      declarations: VariableDeclarator[352,364]
        id: Identifier[352,353] name="a"
        init: ArrayExpression[356,364]
          elements: BinaryExpression[357,363] operator="in"
            left: Identifier[357,358] name="b"
            right: Identifier[362,363] name="c"
    right: ObjectExpression[368,370]
    body: EmptyStatement[371,372]
  body[7]: ForInStatement[373,405]
    left: VariableDeclaration[378,397] kind="var"
      declarations: VariableDeclarator[382,397]
        id: Identifier[382,383] name="a"
        init: ObjectExpression[386,397]
          properties: Property[387,396] kind="init"
            key: Identifier[387,388] name="b"
            value: BinaryExpression[390,396] operator="in"
              left: Identifier[390,391] name="b"
              right: Identifier[395,396] name="c"
    right: ObjectExpression[401,403]
    body: EmptyStatement[404,405]
  body[8]: ForInStatement[406,445]
    left: VariableDeclaration[411,437] kind="var"
      declarations: VariableDeclarator[415,437]
        id: Identifier[415,416] name="a"
        init: ArrowFunctionExpression[419,437]
          params: AssignmentPattern[420,430]
            left: Identifier[420,421] name="x"
            right: BinaryExpression[424,430] operator="in"
              left: Identifier[424,425] name="b"
              right: Identifier[429,430] name="c"
          body: BlockStatement[435,437]
    right: ObjectExpression[441,443]
    body: EmptyStatement[444,445]
  body[9]: ForInStatement[446,492]
    left: VariableDeclaration[451,484] kind="var"
      declarations: VariableDeclarator[455,484]
        id: Identifier[455,456] name="a"
        init: ClassExpression[459,484]
          superClass: BinaryExpression[474,480] operator="in"
            left: Identifier[474,475] name="b"
            right: Identifier[479,480] name="c"
          body: ClassBody[482,484]
    right: ObjectExpression[488,490]
    body: EmptyStatement[491,492]
  body[10]: ForInStatement[493,538]
    left: VariableDeclaration[498,530] kind="var"
      declarations: VariableDeclarator[502,530]
        id: Identifier[502,503] name="a"
        init: FunctionExpression[506,530]
          params: AssignmentPattern[516,526]
            left: Identifier[516,517] name="x"
            right: BinaryExpression[520,526] operator="in"
              left: Identifier[520,521] name="b"
              right: Identifier[525,526] name="c"
          body: BlockStatement[528,530]
    right: ObjectExpression[534,536]
    body: EmptyStatement[537,538]
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (3:5)
```
