## tokenizes: tokens

```
var[1,4] name[5,8] =[9,10] num[11,12] ;[12,13] function[14,22] name[23,34] ([34,35] )[35,36] {[37,38] }[38,39] class[40,45] name[46,54] {[55,56] }[56,57] if[58,60] ([61,62] name[62,65] )[65,66] {[67,68] var[69,72] name[73,79] =[80,81] num[82,83] ;[83,84] }[85,86] else[87,91] {[92,93] var[94,97] name[98,106] =[107,108] num[109,110] ;[110,111] }[112,113] for[114,117] ([118,119] var[119,122] name[123,130] =[131,132] num[133,134] ;[134,135] name[136,143] </>/<=/>=[144,145] num[146,147] ;[147,148] name[149,156] ++/--[156,158] )[158,159] {[160,161] var[162,165] name[166,177] =[178,179] num[180,181] ;[181,182] }[183,184] for[185,188] ([189,190] var[190,193] name[194,203] in[204,206] name[207,210] )[210,211] {[212,213] var[214,217] name[218,231] =[232,233] num[234,235] ;[235,236] }[237,238] for[239,242] ([243,244] var[244,247] name[248,257] name[258,260] [[261,262] name[262,265] ][265,266] )[266,267] {[268,269] var[270,273] name[274,287] =[288,289] num[290,291] ;[291,292] }[293,294] while[295,300] ([301,302] name[302,305] )[305,306] {[307,308] var[309,312] name[313,322] =[323,324] num[325,326] ;[326,327] }[328,329] do[330,332] {[333,334] var[335,338] name[339,350] =[351,352] num[353,354] ;[354,355] }[356,357] while[358,363] ([364,365] name[365,368] )[368,369] ;[369,370] name[371,376] :[376,377] {[378,379] var[380,383] name[384,395] =[396,397] num[398,399] ;[399,400] }[401,402] with[403,407] ([408,409] name[409,412] )[412,413] {[414,415] var[416,419] name[420,428] =[429,430] num[431,432] ;[432,433] }[434,435] try[436,439] {[440,441] var[442,445] name[446,453] =[454,455] num[456,457] ;[457,458] }[459,460] catch[461,466] ([467,468] name[468,473] )[473,474] {[475,476] var[477,480] name[481,490] =[491,492] num[493,494] ;[494,495] }[496,497] finally[498,505] {[506,507] var[508,511] name[512,523] =[524,525] num[526,527] ;[527,528] }[529,530] switch[531,537] ([538,539] name[539,542] )[542,543] {[544,545] case[546,550] num[551,552] :[552,553] var[554,557] name[558,566] =[567,568] num[569,570] ;[570,571] break[572,577] ;[577,578] default[579,586] :[586,587] var[588,591] name[592,603] =[604,605] num[606,607] ;[607,608] }[609,610] {[611,612] var[613,616] name[617,626] =[627,628] num[629,630] ;[630,631] function[632,640] name[641,654] ([654,655] )[655,656] {[657,658] }[658,659] }[660,661] name[662,665] name[666,673] =[674,675] num[676,677] ;[677,678] const[679,684] name[685,696] =[697,698] num[699,700] ;[700,701] function[702,710] name[711,716] ([716,717] )[717,718] {[719,720] var[721,724] name[725,732] =[733,734] num[735,736] ;[736,737] }[738,739] end=740
```

## parses: tree

```
Program[0,740] sourceType="script"
  body[0]: VariableDeclaration[1,13] kind="var"
    declarations: VariableDeclarator[5,12]
      id: Identifier[5,8] name="top"
      init: Literal[11,12] value=1 raw="1"
  body[1]: FunctionDeclaration[14,39]
    id: Identifier[23,34] name="topFunction"
    body: BlockStatement[37,39]
  body[2]: ClassDeclaration[40,57]
    id: Identifier[46,54] name="TopClass"
    body: ClassBody[55,57]
  body[3]: IfStatement[58,113]
    test: Identifier[62,65] name="top"
    consequent: BlockStatement[67,86]
      body: VariableDeclaration[69,84] kind="var"
        declarations: VariableDeclarator[73,83]
          id: Identifier[73,79] name="fromIf"
          init: Literal[82,83] value=1 raw="1"
    alternate: BlockStatement[92,113]
      body: VariableDeclaration[94,111] kind="var"
        declarations: VariableDeclarator[98,110]
          id: Identifier[98,106] name="fromElse"
          init: Literal[109,110] value=2 raw="2"
  body[4]: ForStatement[114,184]
    init: VariableDeclaration[119,134] kind="var"
      declarations: VariableDeclarator[123,134]
        id: Identifier[123,130] name="fromFor"
        init: Literal[133,134] value=0 raw="0"
    test: BinaryExpression[136,147] operator="<"
      left: Identifier[136,143] name="fromFor"
      right: Literal[146,147] value=1 raw="1"
    update: UpdateExpression[149,158] operator="++"
      argument: Identifier[149,156] name="fromFor"
    body: BlockStatement[160,184]
      body: VariableDeclaration[162,182] kind="var"
        declarations: VariableDeclarator[166,181]
          id: Identifier[166,177] name="fromForBody"
          init: Literal[180,181] value=1 raw="1"
  body[5]: ForInStatement[185,238]
    left: VariableDeclaration[190,203] kind="var"
      declarations: VariableDeclarator[194,203]
        id: Identifier[194,203] name="fromForIn"
    right: Identifier[207,210] name="top"
    body: BlockStatement[212,238]
      body: VariableDeclaration[214,236] kind="var"
        declarations: VariableDeclarator[218,235]
          id: Identifier[218,231] name="fromForInBody"
          init: Literal[234,235] value=1 raw="1"
  body[6]: ForOfStatement[239,294]
    left: VariableDeclaration[244,257] kind="var"
      declarations: VariableDeclarator[248,257]
        id: Identifier[248,257] name="fromForOf"
    right: ArrayExpression[261,266]
      elements: Identifier[262,265] name="top"
    body: BlockStatement[268,294]
      body: VariableDeclaration[270,292] kind="var"
        declarations: VariableDeclarator[274,291]
          id: Identifier[274,287] name="fromForOfBody"
          init: Literal[290,291] value=1 raw="1"
  body[7]: WhileStatement[295,329]
    test: Identifier[302,305] name="top"
    body: BlockStatement[307,329]
      body: VariableDeclaration[309,327] kind="var"
        declarations: VariableDeclarator[313,326]
          id: Identifier[313,322] name="fromWhile"
          init: Literal[325,326] value=1 raw="1"
  body[8]: DoWhileStatement[330,370]
    body: BlockStatement[333,357]
      body: VariableDeclaration[335,355] kind="var"
        declarations: VariableDeclarator[339,354]
          id: Identifier[339,350] name="fromDoWhile"
          init: Literal[353,354] value=1 raw="1"
    test: Identifier[365,368] name="top"
  body[9]: LabeledStatement[371,402]
    label: Identifier[371,376] name="label"
    body: BlockStatement[378,402]
      body: VariableDeclaration[380,400] kind="var"
        declarations: VariableDeclarator[384,399]
          id: Identifier[384,395] name="fromLabeled"
          init: Literal[398,399] value=1 raw="1"
  body[10]: WithStatement[403,435]
    object: Identifier[409,412] name="top"
    body: BlockStatement[414,435]
      body: VariableDeclaration[416,433] kind="var"
        declarations: VariableDeclarator[420,432]
          id: Identifier[420,428] name="fromWith"
          init: Literal[431,432] value=1 raw="1"
  body[11]: TryStatement[436,530]
    block: BlockStatement[440,460]
      body: VariableDeclaration[442,458] kind="var"
        declarations: VariableDeclarator[446,457]
          id: Identifier[446,453] name="fromTry"
          init: Literal[456,457] value=1 raw="1"
    handler: CatchClause[461,497]
      param: Identifier[468,473] name="error"
      body: BlockStatement[475,497]
        body: VariableDeclaration[477,495] kind="var"
          declarations: VariableDeclarator[481,494]
            id: Identifier[481,490] name="fromCatch"
            init: Literal[493,494] value=1 raw="1"
    finalizer: BlockStatement[506,530]
      body: VariableDeclaration[508,528] kind="var"
        declarations: VariableDeclarator[512,527]
          id: Identifier[512,523] name="fromFinally"
          init: Literal[526,527] value=1 raw="1"
  body[12]: SwitchStatement[531,610]
    discriminant: Identifier[539,542] name="top"
    cases[0]: SwitchCase[546,578]
      test: Literal[551,552] value=1 raw="1"
      consequent[0]: VariableDeclaration[554,571] kind="var"
        declarations: VariableDeclarator[558,570]
          id: Identifier[558,566] name="fromCase"
          init: Literal[569,570] value=1 raw="1"
      consequent[1]: BreakStatement[572,578]
    cases[1]: SwitchCase[579,608]
      consequent: VariableDeclaration[588,608] kind="var"
        declarations: VariableDeclarator[592,607]
          id: Identifier[592,603] name="fromDefault"
          init: Literal[606,607] value=1 raw="1"
  body[13]: BlockStatement[611,661]
    body[0]: VariableDeclaration[613,631] kind="var"
      declarations: VariableDeclarator[617,630]
        id: Identifier[617,626] name="fromBlock"
        init: Literal[629,630] value=1 raw="1"
    body[1]: FunctionDeclaration[632,659]
      id: Identifier[641,654] name="blockFunction"
      body: BlockStatement[657,659]
  body[14]: VariableDeclaration[662,678] kind="let"
    declarations: VariableDeclarator[666,677]
      id: Identifier[666,673] name="lexical"
      init: Literal[676,677] value=1 raw="1"
  body[15]: VariableDeclaration[679,701] kind="const"
    declarations: VariableDeclarator[685,700]
      id: Identifier[685,696] name="alsoLexical"
      init: Literal[699,700] value=1 raw="1"
  body[16]: FunctionDeclaration[702,739]
    id: Identifier[711,716] name="outer"
    body: BlockStatement[719,739]
      body: VariableDeclaration[721,737] kind="var"
        declarations: VariableDeclarator[725,736]
          id: Identifier[725,732] name="inOuter"
          init: Literal[735,736] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (12:0)
```
