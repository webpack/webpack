## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] name[11,12] ([12,13] )[13,14] ,[14,15] name[16,17] ([17,18] )[18,19] )[19,20] ;[20,21] !/~[22,23] comment[23,36|25,34|23,25]/* name[37,38] ([38,39] name[39,40] ([40,41] )[41,42] ,[42,43] name[44,45] ([45,46] )[46,47] )[47,48] ;[48,49] comment[50,63|52,61|50,52]/* name[64,65] ([65,66] ([66,67] name[67,68] ([68,69] )[69,70] ,[70,71] name[72,73] ([73,74] )[74,75] )[75,76] )[76,77] ;[77,78] [[79,80] ([80,81] name[81,82] ,[82,83] name[84,85] )[85,86] ][86,87] ;[87,88] name[89,90] ([90,91] num[91,92] ||[93,95] ([96,97] [[97,98] name[98,99] ][99,100] =[101,102] [[103,104] num[104,105] ][105,106] )[106,107] ,[107,108] num[109,110] &&[111,113] ([114,115] {[115,116] name[117,118] }[119,120] =[121,122] {[123,124] name[125,126] :[126,127] num[128,129] }[130,131] )[131,132] ,[132,133] num[134,135] ||[136,138] ([139,140] [[140,141] name[141,142] ][142,143] =[144,145] [[146,147] num[147,148] ][148,149] )[149,150] )[150,151] ;[151,152] name[153,154] =[155,156] name[157,158] ?[159,160] ([161,162] name[162,163] =[164,165] num[166,167] )[167,168] ||[169,171] name[172,173] :[174,175] name[176,177] ;[177,178] name[179,180] =[181,182] name[183,184] ?[185,186] name[187,188] :[189,190] ([191,192] name[192,193] ([193,194] )[194,195] ,[195,196] name[197,198] )[198,199] ;[199,200] ([201,202] num[202,203] ||[204,206] name[207,208] )[208,209] `[209,210] template[210,210] `[210,211] ;[211,212] ([213,214] num[214,215] &&[216,218] ([219,220] name[220,221] ,[221,222] name[223,224] )[224,225] )[225,226] `[226,227] template[227,227] `[227,228] ;[228,229] name[230,231] =[232,233] ([234,235] {[235,236] }[236,237] ??[238,240] num[241,242] )[242,243] .[243,244] name[244,245] ;[245,246] name[247,248] ([248,249] ([249,250] ([250,251] ([251,252] )[252,253] =>[254,256] {[257,258] }[258,259] )[259,260] ??[261,263] num[264,265] )[265,266] )[266,267] ;[267,268] name[269,270] =[271,272] +/-[273,274] ([274,275] num[275,276] &&[277,279] +/-[280,281] name[281,282] )[282,283] ;[283,284] for[285,288] ([289,290] ([290,291] name[291,292] in[293,295] name[296,297] )[297,298] ;[298,299] name[300,301] ;[301,302] )[303,304] break[305,310] ;[310,311] name[312,313] =[314,315] !/~[316,317] ([317,318] name[318,319] ||[320,322] !/~[323,324] ([324,325] name[325,326] in[327,329] name[330,331] )[331,332] )[332,333] ;[333,334] name[335,336] =[337,338] ([339,340] name[340,341] </>/<=/>=[342,343] name[344,345] ?[346,347] !/~[348,349] num[349,350] :[351,352] !/~[353,354] num[354,355] )[355,356] &&[357,359] name[360,361] ;[361,362] if[363,365] ([366,367] !/~[367,368] !/~[368,369] ([369,370] !/~[370,371] name[371,372] &&[373,375] name[376,377] )[377,378] )[378,379] name[380,381] ([381,382] )[382,383] ;[383,384] +/-[385,386] ([386,387] name[387,388] ([388,389] )[389,390] ,[390,391] +/-[392,393] name[393,394] )[394,395] ;[395,396] void[397,401] {[402,403] name[404,405] :[405,406] name[407,408] ([408,409] )[409,410] }[411,412] .[412,413] name[413,414] ;[414,415] delete[416,422] {[423,424] name[425,426] :[426,427] name[428,429] ([429,430] )[430,431] }[432,433] .[433,434] name[434,435] .[435,436] name[436,437] ([437,438] )[438,439] ;[439,440] if[441,443] ([444,445] {[445,446] name[447,448] ([448,449] )[449,450] {[451,452] }[452,453] }[454,455] ?.[455,457] name[457,458] ([458,459] )[459,460] )[460,461] name[462,463] ([463,464] )[464,465] ;[465,466] else[467,471] name[472,473] ([473,474] )[474,475] ;[475,476] !/~[477,478] !/~[478,479] ([479,480] function[480,488] ([489,490] )[490,491] {[492,493] name[494,495] ([495,496] )[496,497] ;[497,498] }[499,500] ([500,501] )[501,502] ==/!=/===/!==[503,505] name[506,507] )[507,508] ;[508,509] name[510,511] =[512,513] !/~[514,515] !/~[515,516] ([516,517] function[517,525] ([526,527] )[527,528] {[529,530] name[531,532] ([532,533] )[533,534] ;[534,535] }[536,537] ([537,538] )[538,539] ==/!=/===/!==[540,542] name[543,544] )[544,545] ;[545,546] name[547,548] =[549,550] name[551,552] ;[552,553] name[554,555] ?[556,557] num[558,559] :[560,561] num[562,563] ;[563,564] function[565,573] name[574,575] ([575,576] name[576,577] )[577,578] {[579,580] var[581,584] name[585,586] =[587,588] name[589,590] ++/--[590,592] ;[592,593] return[594,600] name[601,602] **[603,605] num[606,607] ;[607,608] }[609,610] function[611,619] name[620,621] ([621,622] )[622,623] {[624,625] var[626,629] name[630,631] =[632,633] function[634,642] ([643,644] )[644,645] {[646,647] return[648,654] num[655,656] ;[656,657] }[658,659] ;[659,660] return[661,667] name[668,669] ([669,670] )[670,671] .[671,672] name[672,673] ;[673,674] }[675,676] name[677,678] =[679,680] new[681,684] ([685,686] name[686,691] ([691,692] num[692,693] ,[693,694] num[695,696] )[696,697] )[697,698] ;[698,699] name[700,701] =[702,703] new[704,707] ([708,709] function[709,717] ([718,719] name[719,720] )[720,721] {[722,723] this[724,728] .[728,729] name[729,730] =[731,732] num[733,734] ;[734,735] }[736,737] )[737,738] ([738,739] num[739,740] )[740,741] ;[741,742] name[743,744] ([744,745] num[745,746] )[746,747] ,[747,748] name[749,750] ([750,751] )[751,752] ;[752,753] name[754,755] =[756,757] {[758,759] name[760,761] :[761,762] num[763,764] ||[765,767] ([768,769] name[769,770] =[771,772] num[773,774] )[774,775] ,[775,776] [[777,778] num[778,779] ||[780,782] ([783,784] name[784,785] =[786,787] num[788,789] )[789,790] ][790,791] :[791,792] num[793,794] }[795,796] ;[796,797] name[798,799] =[800,801] name[802,803] ?[804,805] name[806,807] :[808,809] ([810,811] name[811,812] ([812,813] num[813,814] )[814,815] ([815,816] num[816,817] )[817,818] ,[818,819] name[820,821] )[821,822] ;[822,823] name[824,825] =[826,827] name[828,829] ?[830,831] name[832,833] :[834,835] ([836,837] name[837,838] ([838,839] )[839,840] +/-[841,842] num[843,844] ,[844,845] name[846,847] )[847,848] ;[848,849] if[850,852] ([853,854] name[854,855] )[855,856] {[857,858] if[860,862] ([863,864] {[864,865] }[865,866] .[866,867] name[867,868] )[868,869] name[870,871] ([871,872] )[872,873] ;[873,874] else[876,880] name[881,882] ([882,883] )[883,884] ;[884,885] name[887,888] ([888,889] )[889,890] ;[890,891] }[892,893] name[894,895] =[896,897] new[898,901] name[902,903] ([903,904] num[904,905] )[905,906] ;[906,907] end=908
```

## parses: tree

```
Program[0,908] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="const"
    declarations: VariableDeclarator[6,20]
      id: Identifier[6,7] name="s"
      init: SequenceExpression[11,19]
        expressions[0]: CallExpression[11,14]
          callee: Identifier[11,12] name="g"
        expressions[1]: CallExpression[16,19]
          callee: Identifier[16,17] name="h"
  body[1]: ExpressionStatement[22,49]
    expression: UnaryExpression[22,48] prefix operator="!"
      argument: CallExpression[37,48]
        callee: Identifier[37,38] name="f"
        arguments[0]: CallExpression[39,42]
          callee: Identifier[39,40] name="g"
        arguments[1]: CallExpression[44,47]
          callee: Identifier[44,45] name="h"
  body[2]: ExpressionStatement[64,78]
    expression: CallExpression[64,77]
      callee: Identifier[64,65] name="f"
      arguments: SequenceExpression[67,75]
        expressions[0]: CallExpression[67,70]
          callee: Identifier[67,68] name="g"
        expressions[1]: CallExpression[72,75]
          callee: Identifier[72,73] name="h"
  body[3]: ExpressionStatement[79,88]
    expression: ArrayExpression[79,87]
      elements: SequenceExpression[81,85]
        expressions[0]: Identifier[81,82] name="a"
        expressions[1]: Identifier[84,85] name="b"
  body[4]: ExpressionStatement[89,152]
    expression: CallExpression[89,151]
      callee: Identifier[89,90] name="f"
      arguments[0]: LogicalExpression[91,107] operator="||"
        left: Literal[91,92] value=0 raw="0"
        right: AssignmentExpression[97,106] operator="="
          left: ArrayPattern[97,100]
            elements: Identifier[98,99] name="a"
          right: ArrayExpression[103,106]
            elements: Literal[104,105] value=1 raw="1"
      arguments[1]: LogicalExpression[109,132] operator="&&"
        left: Literal[109,110] value=1 raw="1"
        right: AssignmentExpression[115,131] operator="="
          left: ObjectPattern[115,120]
            properties: Property[117,118] shorthand kind="init"
              key: Identifier[117,118] name="b"
              value: Identifier[117,118] name="b"
          right: ObjectExpression[123,131]
            properties: Property[125,129] kind="init"
              key: Identifier[125,126] name="b"
              value: Literal[128,129] value=2 raw="2"
      arguments[2]: LogicalExpression[134,150] operator="||"
        left: Literal[134,135] value=0 raw="0"
        right: AssignmentExpression[140,149] operator="="
          left: ArrayPattern[140,143]
            elements: Identifier[141,142] name="c"
          right: ArrayExpression[146,149]
            elements: Literal[147,148] value=1 raw="1"
  body[5]: ExpressionStatement[153,178]
    expression: AssignmentExpression[153,177] operator="="
      left: Identifier[153,154] name="x"
      right: ConditionalExpression[157,177]
        test: Identifier[157,158] name="a"
        consequent: LogicalExpression[161,173] operator="||"
          left: AssignmentExpression[162,167] operator="="
            left: Identifier[162,163] name="y"
            right: Literal[166,167] value=1 raw="1"
          right: Identifier[172,173] name="c"
        alternate: Identifier[176,177] name="c"
  body[6]: ExpressionStatement[179,200]
    expression: AssignmentExpression[179,199] operator="="
      left: Identifier[179,180] name="x"
      right: ConditionalExpression[183,199]
        test: Identifier[183,184] name="a"
        consequent: Identifier[187,188] name="c"
        alternate: SequenceExpression[192,198]
          expressions[0]: CallExpression[192,195]
            callee: Identifier[192,193] name="f"
          expressions[1]: Identifier[197,198] name="c"
  body[7]: ExpressionStatement[201,212]
    expression: TaggedTemplateExpression[201,211]
      tag: LogicalExpression[202,208] operator="||"
        left: Literal[202,203] value=0 raw="0"
        right: Identifier[207,208] name="g"
      quasi: TemplateLiteral[209,211]
        quasis: TemplateElement[210,210] value={"raw":"","cooked":""} tail
  body[8]: ExpressionStatement[213,229]
    expression: TaggedTemplateExpression[213,228]
      tag: LogicalExpression[214,225] operator="&&"
        left: Literal[214,215] value=1 raw="1"
        right: SequenceExpression[220,224]
          expressions[0]: Identifier[220,221] name="a"
          expressions[1]: Identifier[223,224] name="b"
      quasi: TemplateLiteral[226,228]
        quasis: TemplateElement[227,227] value={"raw":"","cooked":""} tail
  body[9]: ExpressionStatement[230,246]
    expression: AssignmentExpression[230,245] operator="="
      left: Identifier[230,231] name="x"
      right: MemberExpression[234,245]
        object: LogicalExpression[235,242] operator="??"
          left: ObjectExpression[235,237]
          right: Literal[241,242] value=1 raw="1"
        property: Identifier[244,245] name="y"
  body[10]: ExpressionStatement[247,268]
    expression: CallExpression[247,267]
      callee: Identifier[247,248] name="x"
      arguments: LogicalExpression[250,265] operator="??"
        left: ArrowFunctionExpression[251,259]
          body: BlockStatement[257,259]
        right: Literal[264,265] value=1 raw="1"
  body[11]: ExpressionStatement[269,284]
    expression: AssignmentExpression[269,283] operator="="
      left: Identifier[269,270] name="a"
      right: UnaryExpression[273,283] prefix operator="-"
        argument: LogicalExpression[275,282] operator="&&"
          left: Literal[275,276] value=1 raw="1"
          right: UnaryExpression[280,282] prefix operator="-"
            argument: Identifier[281,282] name="b"
  body[12]: ForStatement[285,311]
    init: BinaryExpression[291,297] operator="in"
      left: Identifier[291,292] name="a"
      right: Identifier[296,297] name="b"
    test: Identifier[300,301] name="c"
    body: BreakStatement[305,311]
  body[13]: ExpressionStatement[312,334]
    expression: AssignmentExpression[312,333] operator="="
      left: Identifier[312,313] name="x"
      right: UnaryExpression[316,333] prefix operator="!"
        argument: LogicalExpression[318,332] operator="||"
          left: Identifier[318,319] name="a"
          right: UnaryExpression[323,332] prefix operator="!"
            argument: BinaryExpression[325,331] operator="in"
              left: Identifier[325,326] name="b"
              right: Identifier[330,331] name="c"
  body[14]: ExpressionStatement[335,362]
    expression: AssignmentExpression[335,361] operator="="
      left: Identifier[335,336] name="x"
      right: LogicalExpression[339,361] operator="&&"
        left: ConditionalExpression[340,355]
          test: BinaryExpression[340,345] operator="<"
            left: Identifier[340,341] name="a"
            right: Identifier[344,345] name="b"
          consequent: UnaryExpression[348,350] prefix operator="!"
            argument: Literal[349,350] value=0 raw="0"
          alternate: UnaryExpression[353,355] prefix operator="!"
            argument: Literal[354,355] value=1 raw="1"
        right: Identifier[360,361] name="c"
  body[15]: IfStatement[363,384]
    test: UnaryExpression[367,378] prefix operator="!"
      argument: UnaryExpression[368,378] prefix operator="!"
        argument: LogicalExpression[370,377] operator="&&"
          left: UnaryExpression[370,372] prefix operator="!"
            argument: Identifier[371,372] name="b"
          right: Identifier[376,377] name="c"
    consequent: ExpressionStatement[380,384]
      expression: CallExpression[380,383]
        callee: Identifier[380,381] name="f"
  body[16]: ExpressionStatement[385,396]
    expression: UnaryExpression[385,395] prefix operator="-"
      argument: SequenceExpression[387,394]
        expressions[0]: CallExpression[387,390]
          callee: Identifier[387,388] name="a"
        expressions[1]: UnaryExpression[392,394] prefix operator="-"
          argument: Identifier[393,394] name="b"
  body[17]: ExpressionStatement[397,415]
    expression: UnaryExpression[397,414] prefix operator="void"
      argument: MemberExpression[402,414]
        object: ObjectExpression[402,412]
          properties: Property[404,410] kind="init"
            key: Identifier[404,405] name="a"
            value: CallExpression[407,410]
              callee: Identifier[407,408] name="g"
        property: Identifier[413,414] name="b"
  body[18]: ExpressionStatement[416,440]
    expression: UnaryExpression[416,439] prefix operator="delete"
      argument: CallExpression[423,439]
        callee: MemberExpression[423,437]
          object: MemberExpression[423,435]
            object: ObjectExpression[423,433]
              properties: Property[425,431] kind="init"
                key: Identifier[425,426] name="a"
                value: CallExpression[428,431]
                  callee: Identifier[428,429] name="g"
            property: Identifier[434,435] name="b"
          property: Identifier[436,437] name="c"
  body[19]: IfStatement[441,476]
    test: ChainExpression[445,460]
      expression: CallExpression[445,460]
        callee: MemberExpression[445,458] optional
          object: ObjectExpression[445,455]
            properties: Property[447,453] method kind="init"
              key: Identifier[447,448] name="m"
              value: FunctionExpression[448,453]
                body: BlockStatement[451,453]
          property: Identifier[457,458] name="m"
    consequent: ExpressionStatement[462,466]
      expression: CallExpression[462,465]
        callee: Identifier[462,463] name="a"
    alternate: ExpressionStatement[472,476]
      expression: CallExpression[472,475]
        callee: Identifier[472,473] name="b"
  body[20]: ExpressionStatement[477,509]
    expression: UnaryExpression[477,508] prefix operator="!"
      argument: UnaryExpression[478,508] prefix operator="!"
        argument: BinaryExpression[480,507] operator="=="
          left: CallExpression[480,502]
            callee: FunctionExpression[480,500]
              body: BlockStatement[492,500]
                body: ExpressionStatement[494,498]
                  expression: CallExpression[494,497]
                    callee: Identifier[494,495] name="g"
          right: Identifier[506,507] name="x"
  body[21]: ExpressionStatement[510,546]
    expression: AssignmentExpression[510,545] operator="="
      left: Identifier[510,511] name="x"
      right: UnaryExpression[514,545] prefix operator="!"
        argument: UnaryExpression[515,545] prefix operator="!"
          argument: BinaryExpression[517,544] operator="=="
            left: CallExpression[517,539]
              callee: FunctionExpression[517,537]
                body: BlockStatement[529,537]
                  body: ExpressionStatement[531,535]
                    expression: CallExpression[531,534]
                      callee: Identifier[531,532] name="g"
            right: Identifier[543,544] name="x"
  body[22]: ExpressionStatement[547,553]
    expression: AssignmentExpression[547,552] operator="="
      left: Identifier[547,548] name="a"
      right: Identifier[551,552] name="c"
  body[23]: ExpressionStatement[554,564]
    expression: ConditionalExpression[554,563]
      test: Identifier[554,555] name="a"
      consequent: Literal[558,559] value=1 raw="1"
      alternate: Literal[562,563] value=1 raw="1"
  body[24]: FunctionDeclaration[565,610]
    id: Identifier[574,575] name="k"
    params: Identifier[576,577] name="i"
    body: BlockStatement[579,610]
      body[0]: VariableDeclaration[581,593] kind="var"
        declarations: VariableDeclarator[585,592]
          id: Identifier[585,586] name="x"
          init: UpdateExpression[589,592] operator="++"
            argument: Identifier[589,590] name="i"
      body[1]: ReturnStatement[594,608]
        argument: BinaryExpression[601,607] operator="**"
          left: Identifier[601,602] name="x"
          right: Literal[606,607] value=2 raw="2"
  body[25]: FunctionDeclaration[611,676]
    id: Identifier[620,621] name="n"
    body: BlockStatement[624,676]
      body[0]: VariableDeclaration[626,660] kind="var"
        declarations: VariableDeclarator[630,659]
          id: Identifier[630,631] name="t"
          init: FunctionExpression[634,659]
            body: BlockStatement[646,659]
              body: ReturnStatement[648,657]
                argument: Literal[655,656] value=1 raw="1"
      body[1]: ReturnStatement[661,674]
        argument: MemberExpression[668,673]
          object: CallExpression[668,671]
            callee: Identifier[668,669] name="t"
          property: Identifier[672,673] name="a"
  body[26]: ExpressionStatement[677,699]
    expression: AssignmentExpression[677,698] operator="="
      left: Identifier[677,678] name="x"
      right: NewExpression[681,698]
        callee: CallExpression[686,697]
          callee: Identifier[686,691] name="Array"
          arguments[0]: Literal[692,693] value=1 raw="1"
          arguments[1]: Literal[695,696] value=2 raw="2"
  body[27]: ExpressionStatement[700,742]
    expression: AssignmentExpression[700,741] operator="="
      left: Identifier[700,701] name="x"
      right: NewExpression[704,741]
        callee: FunctionExpression[709,737]
          params: Identifier[719,720] name="z"
          body: BlockStatement[722,737]
            body: ExpressionStatement[724,735]
              expression: AssignmentExpression[724,734] operator="="
                left: MemberExpression[724,730]
                  object: ThisExpression[724,728]
                  property: Identifier[729,730] name="b"
                right: Literal[733,734] value=1 raw="1"
        arguments: Literal[739,740] value=1 raw="1"
  body[28]: ExpressionStatement[743,753]
    expression: SequenceExpression[743,752]
      expressions[0]: CallExpression[743,747]
        callee: Identifier[743,744] name="k"
        arguments: Literal[745,746] value=1 raw="1"
      expressions[1]: CallExpression[749,752]
        callee: Identifier[749,750] name="n"
  body[29]: ExpressionStatement[754,797]
    expression: AssignmentExpression[754,796] operator="="
      left: Identifier[754,755] name="x"
      right: ObjectExpression[758,796]
        properties[0]: Property[760,775] kind="init"
          key: Identifier[760,761] name="k"
          value: LogicalExpression[763,775] operator="||"
            left: Literal[763,764] value=0 raw="0"
            right: AssignmentExpression[769,774] operator="="
              left: Identifier[769,770] name="a"
              right: Literal[773,774] value=1 raw="1"
        properties[1]: Property[777,794] computed kind="init"
          key: LogicalExpression[778,790] operator="||"
            left: Literal[778,779] value=0 raw="0"
            right: AssignmentExpression[784,789] operator="="
              left: Identifier[784,785] name="b"
              right: Literal[788,789] value=1 raw="1"
          value: Literal[793,794] value=1 raw="1"
  body[30]: ExpressionStatement[798,823]
    expression: AssignmentExpression[798,822] operator="="
      left: Identifier[798,799] name="x"
      right: ConditionalExpression[802,822]
        test: Identifier[802,803] name="a"
        consequent: Identifier[806,807] name="c"
        alternate: SequenceExpression[811,821]
          expressions[0]: CallExpression[811,818]
            callee: CallExpression[811,815]
              callee: Identifier[811,812] name="f"
              arguments: Literal[813,814] value=1 raw="1"
            arguments: Literal[816,817] value=2 raw="2"
          expressions[1]: Identifier[820,821] name="c"
  body[31]: ExpressionStatement[824,849]
    expression: AssignmentExpression[824,848] operator="="
      left: Identifier[824,825] name="x"
      right: ConditionalExpression[828,848]
        test: Identifier[828,829] name="a"
        consequent: Identifier[832,833] name="c"
        alternate: SequenceExpression[837,847]
          expressions[0]: BinaryExpression[837,844] operator="+"
            left: CallExpression[837,840]
              callee: Identifier[837,838] name="g"
            right: Literal[843,844] value=1 raw="1"
          expressions[1]: Identifier[846,847] name="c"
  body[32]: IfStatement[850,893]
    test: Identifier[854,855] name="x"
    consequent: BlockStatement[857,893]
      body[0]: IfStatement[860,885]
        test: MemberExpression[864,868]
          object: ObjectExpression[864,866]
          property: Identifier[867,868] name="a"
        consequent: ExpressionStatement[870,874]
          expression: CallExpression[870,873]
            callee: Identifier[870,871] name="b"
        alternate: ExpressionStatement[881,885]
          expression: CallExpression[881,884]
            callee: Identifier[881,882] name="c"
      body[1]: ExpressionStatement[887,891]
        expression: CallExpression[887,890]
          callee: Identifier[887,888] name="y"
  body[33]: ExpressionStatement[894,907]
    expression: AssignmentExpression[894,906] operator="="
      left: Identifier[894,895] name="x"
      right: NewExpression[898,906]
        callee: Identifier[902,903] name="F"
        arguments: Literal[904,905] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
const s = (g(), h());
!f(g(), h());
f((g(), h()));
[(a, b)];
f(0 || ([a] = [1]), 1 && ({ b } = { b: 2 }), 0 || ([c] = [1]));
x = a ? (y = 1) || c : c;
x = a ? c : (f(), c);
(0 || g)``;
(1 && (a, b))``;
x = ({} ?? 1).y;
x((() => {}) ?? 1);
a = -(1 && -b);
for ((a in b); c;) break;
x = !(a || !(b in c));
x = (a < b ? !0 : !1) && c;
if (!!(!b && c)) f();
-(a(), -b);
void { a: g() }.b;
delete { a: g() }.b.c();
if ({ m() {} }?.m()) a(); else b();
!!(
    function() {
      g();
    }() == x
  );
x =
  !!(
      function() {
        g();
      }() == x
    );
a = c;
a ? 1 : 1;
function k(i) {
  var x = i++;
  return x ** 2;
}
function n() {
  var t =
    function() {
      return 1;
    };
  return t().a;
}
x = new (Array(1, 2));
x =
  new function(z) {
    this.b = 1;
  }(1);
k(1), n();
x = { k: 0 || (a = 1), [0 || (b = 1)]: 1 };
x = a ? c : (f(1)(2), c);
x = a ? c : (g() + 1, c);
if (x) {
  if ({}.a) b(); else c();
  y();
}
x = new F(1);
```

## prints {"mode":"minify"}: code

```
const s=(g(),h());!f(g(),h());f((g(),h()));[(a,b)];f(0||([a]=[1]),1&&({b}={b:2}),0||([c]=[1]));x=a?(y=1)||c:c;x=a?c:(f(),c);(0||g)``;(1&&(a,b))``;x=({}??1).y;x((()=>{})??1);a=-(1&&-b);for((a in b);c;)break;x=!(a||!(b in c));x=(a<b?!0:!1)&&c;if(!!(!b&&c))f();-(a(),-b);void{a:g()}.b;delete{a:g()}.b.c();if({m(){}}?.m())a();else b();!!(function(){g()}()==x);x=!!(function(){g()}()==x);a=c;a?1:1;function k(i){var x=i++;return x**2}function n(){var t=function(){return 1};return t().a}x=new(Array(1,2));x=new function(z){this.b=1}(1);k(1),n();x={k:0||(a=1),[0||(b=1)]:1};x=a?c:(f(1)(2),c);x=a?c:(g()+1,c);if(x){if({}.a)b();else c();y()}x=new F(1);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
const s=(g(),h());g(),h(),g(),h(),a,b,f([a]=[1],({b}={b:2}),([c]=[1])),x=a?y=1:c,x=(a||f(),c),g``,(a,b)``,x={}.y,x(()=>{}),a=- -b,a in b,c,x=!a&&b in c,x=a<b&&c,b||!c||f(),a(),- -b;(void g());({a:g()}).b.c();({m(){}}).m()?a():b();(function(){g()})()==x;x=function(){g()}()==x,a=c,a;function k(i){return i++**2}function n(){return 1..a}x=new[1,2],x=new function(){this.b=1},k(1),n(),x={k:a=1,[b=1]:1},x=(a||f(1)(2),c),x=(a||g()+1,c);if(x)c(),y();x=new F(1);
```

## prints {"mode":"minify","compress":{},"mangle":false,"source":"a.js"}: code

```
const s=(g(),h());g(),h(),g(),h(),a,b,f([a]=[1],({b}={b:2}),([c]=[1])),x=a?y=1:c,x=(a||f(),c),g``,(a,b)``,x={}.y,x(()=>{}),a=- -b,a in b,c,x=!a&&b in c,x=a<b&&c,b||!c||f(),a(),- -b;(void g());({a:g()}).b.c();({m(){}}).m()?a():b();(function(){g()})()==x;x=function(){g()}()==x,a=c,a;function k(i){return i++**2}function n(){return 1..a}x=new[1,2],x=new function(){this.b=1},k(1),n(),x={k:a=1,[b=1]:1},x=(a||f(1)(2),c),x=(a||g()+1,c);if(x)c(),y();x=new F(1);
```

## prints {"mode":"copy"}: code

```
const s = (g(), h());
!/*@__PURE__*/ f(g(), h());
/*@__PURE__*/ f((g(), h()));
[(a, b)];
f(0 || ([a] = [1]), 1 && ({ b } = { b: 2 }), 0 || ([c] = [1]));
x = a ? (y = 1) || c : c;
x = a ? c : (f(), c);
(0 || g)``;
(1 && (a, b))``;
x = ({} ?? 1).y;
x(((() => {}) ?? 1));
a = -(1 && -b);
for ((a in b); c; ) break;
x = !(a || !(b in c));
x = (a < b ? !0 : !1) && c;
if (!!(!b && c)) f();
-(a(), -b);
void { a: g() }.b;
delete { a: g() }.b.c();
if ({ m() {} }?.m()) a(); else b();
!!(function () { g(); }() == x);
x = !!(function () { g(); }() == x);
a = c; a ? 1 : 1;
function k(i) { var x = i++; return x ** 2; }
function n() { var t = function () { return 1; }; return t().a; }
x = new (Array(1, 2));
x = new (function (z) { this.b = 1; })(1);
k(1), n();
x = { k: 0 || (a = 1), [0 || (b = 1)]: 1 };
x = a ? c : (f(1)(2), c);
x = a ? c : (g() + 1, c);
if (x) {
	if ({}.a) b();
	else c();
	y();
}
x = new F(1);

```
