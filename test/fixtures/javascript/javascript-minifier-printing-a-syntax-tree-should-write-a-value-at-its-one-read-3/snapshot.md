## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] var[15,18] name[19,20] =[21,22] {[23,24] }[24,25] ;[25,26] for[27,30] ([31,32] var[32,35] name[36,37] in[38,40] name[41,42] )[42,43] name[44,47] ([47,48] name[48,49] )[49,50] }[51,52] function[53,61] name[62,63] ([63,64] )[64,65] {[66,67] var[68,71] name[72,73] =[74,75] name[76,77] ;[77,78] for[79,82] ([83,84] var[84,87] name[88,89] name[90,92] name[93,94] )[94,95] name[96,99] ([99,100] name[100,101] )[101,102] }[103,104] function[105,113] name[114,115] ([115,116] )[116,117] {[118,119] name[120,123] name[124,125] =[126,127] name[128,129] ;[129,130] for[131,134] ([135,136] name[136,139] name[140,141] name[142,144] name[145,146] )[146,147] name[148,151] ([151,152] name[152,153] )[153,154] }[155,156] function[157,165] name[166,167] ([167,168] )[168,169] {[170,171] var[172,175] name[176,177] =[178,179] name[180,181] ;[181,182] for[183,186] ([187,188] var[188,191] name[192,193] =[194,195] name[196,197] ;[197,198] name[199,200] </>/<=/>=[201,202] num[203,204] ;[204,205] name[206,207] ++/--[207,209] )[209,210] {[211,212] name[213,216] name[217,218] ;[218,219] name[220,223] ([223,224] name[224,225] )[225,226] }[227,228] }[229,230] function[231,239] name[240,241] ([241,242] name[242,243] )[243,244] {[245,246] var[247,250] name[251,252] =[253,254] string[255,258|256,257]="k" in[259,261] name[262,263] ;[263,264] for[265,268] ([269,270] var[270,273] name[274,275] =[276,277] name[278,279] ;[279,280] name[281,282] ;[282,283] )[283,284] name[285,288] ([288,289] name[289,290] )[290,291] }[292,293] function[294,302] name[303,304] ([304,305] )[305,306] {[307,308] var[309,312] name[313,314] =[315,316] name[317,318] ([318,319] )[319,320] ;[320,321] for[322,325] ([326,327] name[327,330] name[331,332] =[333,334] name[335,336] ;[336,337] name[338,339] ;[339,340] )[340,341] name[342,345] ([345,346] ([346,347] )[347,348] =>[349,351] name[352,353] )[353,354] }[355,356] function[357,365] name[366,367] ([367,368] )[368,369] {[370,371] var[372,375] name[376,377] =[378,379] name[380,381] ([381,382] )[382,383] ;[383,384] for[385,388] ([389,390] var[390,393] name[394,395] =[396,397] num[398,399] in[400,402] name[403,404] )[404,405] name[406,409] ([409,410] name[410,411] )[411,412] }[413,414] function[415,423] name[424,425] ([425,426] name[426,427] )[427,428] {[429,430] var[431,434] name[435,436] ;[436,437] name[438,439] =[440,441] name[442,443] ([443,444] )[444,445] ;[445,446] for[447,450] ([451,452] name[452,453] .[453,454] name[454,455] in[456,458] name[459,460] )[460,461] name[462,465] ([465,466] name[466,467] )[467,468] }[469,470] function[471,479] name[480,481] ([481,482] )[482,483] {[484,485] name[486,489] name[490,491] =[492,493] name[494,495] ([495,496] )[496,497] ;[497,498] for[499,502] ([503,504] name[504,507] name[508,509] =[510,511] ([512,513] )[513,514] =>[515,517] name[518,519] ;[519,520] ;[521,522] )[522,523] name[524,527] ([527,528] name[528,529] )[529,530] }[531,532] function[533,541] name[542,543] ([543,544] )[544,545] {[546,547] name[548,551] name[552,553] =[554,555] name[556,557] ([557,558] )[558,559] ;[559,560] for[561,564] ([565,566] const[566,571] [[572,573] name[573,574] ][574,575] name[576,578] name[579,580] )[580,581] name[582,585] ([585,586] name[586,587] )[587,588] }[589,590] function[591,599] name[600,601] ([601,602] )[602,603] {[604,605] var[606,609] name[610,611] ,[611,612] name[613,614] =[615,616] name[617,618] ([618,619] )[619,620] ;[620,621] for[622,625] ([626,627] name[627,628] =[629,630] name[631,632] ;[632,633] name[634,635] ;[635,636] )[636,637] name[638,641] ([641,642] name[642,643] )[643,644] }[645,646] end=647
```

## parses: tree

```
Program[0,647] sourceType="script"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="a"
    body: BlockStatement[13,52]
      body[0]: VariableDeclaration[15,26] kind="var"
        declarations: VariableDeclarator[19,25]
          id: Identifier[19,20] name="x"
          init: ObjectExpression[23,25]
      body[1]: ForInStatement[27,50]
        left: VariableDeclaration[32,37] kind="var"
          declarations: VariableDeclarator[36,37]
            id: Identifier[36,37] name="k"
        right: Identifier[41,42] name="x"
        body: ExpressionStatement[44,50]
          expression: CallExpression[44,50]
            callee: Identifier[44,47] name="use"
            arguments: Identifier[48,49] name="k"
  body[1]: FunctionDeclaration[53,104]
    id: Identifier[62,63] name="b"
    body: BlockStatement[66,104]
      body[0]: VariableDeclaration[68,78] kind="var"
        declarations: VariableDeclarator[72,77]
          id: Identifier[72,73] name="x"
          init: Identifier[76,77] name="k"
      body[1]: ForOfStatement[79,102]
        left: VariableDeclaration[84,89] kind="var"
          declarations: VariableDeclarator[88,89]
            id: Identifier[88,89] name="k"
        right: Identifier[93,94] name="x"
        body: ExpressionStatement[96,102]
          expression: CallExpression[96,102]
            callee: Identifier[96,99] name="use"
            arguments: Identifier[100,101] name="k"
  body[2]: FunctionDeclaration[105,156]
    id: Identifier[114,115] name="c"
    body: BlockStatement[118,156]
      body[0]: VariableDeclaration[120,130] kind="let"
        declarations: VariableDeclarator[124,129]
          id: Identifier[124,125] name="x"
          init: Identifier[128,129] name="k"
      body[1]: ForOfStatement[131,154]
        left: VariableDeclaration[136,141] kind="let"
          declarations: VariableDeclarator[140,141]
            id: Identifier[140,141] name="k"
        right: Identifier[145,146] name="x"
        body: ExpressionStatement[148,154]
          expression: CallExpression[148,154]
            callee: Identifier[148,151] name="use"
            arguments: Identifier[152,153] name="k"
  body[3]: FunctionDeclaration[157,230]
    id: Identifier[166,167] name="d"
    body: BlockStatement[170,230]
      body[0]: VariableDeclaration[172,182] kind="var"
        declarations: VariableDeclarator[176,181]
          id: Identifier[176,177] name="x"
          init: Identifier[180,181] name="j"
      body[1]: ForStatement[183,228]
        init: VariableDeclaration[188,197] kind="var"
          declarations: VariableDeclarator[192,197]
            id: Identifier[192,193] name="i"
            init: Identifier[196,197] name="x"
        test: BinaryExpression[199,204] operator="<"
          left: Identifier[199,200] name="i"
          right: Literal[203,204] value=9 raw="9"
        update: UpdateExpression[206,209] operator="++"
          argument: Identifier[206,207] name="i"
        body: BlockStatement[211,228]
          body[0]: VariableDeclaration[213,219] kind="let"
            declarations: VariableDeclarator[217,218]
              id: Identifier[217,218] name="j"
          body[1]: ExpressionStatement[220,226]
            expression: CallExpression[220,226]
              callee: Identifier[220,223] name="use"
              arguments: Identifier[224,225] name="i"
  body[4]: FunctionDeclaration[231,293]
    id: Identifier[240,241] name="e"
    params: Identifier[242,243] name="o"
    body: BlockStatement[245,293]
      body[0]: VariableDeclaration[247,264] kind="var"
        declarations: VariableDeclarator[251,263]
          id: Identifier[251,252] name="x"
          init: BinaryExpression[255,263] operator="in"
            left: Literal[255,258] value="k" raw="\"k\""
            right: Identifier[262,263] name="o"
      body[1]: ForStatement[265,291]
        init: VariableDeclaration[270,279] kind="var"
          declarations: VariableDeclarator[274,279]
            id: Identifier[274,275] name="i"
            init: Identifier[278,279] name="x"
        test: Identifier[281,282] name="i"
        body: ExpressionStatement[285,291]
          expression: CallExpression[285,291]
            callee: Identifier[285,288] name="use"
            arguments: Identifier[289,290] name="i"
  body[5]: FunctionDeclaration[294,356]
    id: Identifier[303,304] name="f"
    body: BlockStatement[307,356]
      body[0]: VariableDeclaration[309,321] kind="var"
        declarations: VariableDeclarator[313,320]
          id: Identifier[313,314] name="x"
          init: CallExpression[317,320]
            callee: Identifier[317,318] name="g"
      body[1]: ForStatement[322,354]
        init: VariableDeclaration[327,336] kind="let"
          declarations: VariableDeclarator[331,336]
            id: Identifier[331,332] name="i"
            init: Identifier[335,336] name="x"
        test: Identifier[338,339] name="i"
        body: ExpressionStatement[342,354]
          expression: CallExpression[342,354]
            callee: Identifier[342,345] name="use"
            arguments: ArrowFunctionExpression[346,353] expression
              body: Identifier[352,353] name="i"
  body[6]: FunctionDeclaration[357,414]
    id: Identifier[366,367] name="h"
    body: BlockStatement[370,414]
      body[0]: VariableDeclaration[372,384] kind="var"
        declarations: VariableDeclarator[376,383]
          id: Identifier[376,377] name="x"
          init: CallExpression[380,383]
            callee: Identifier[380,381] name="g"
      body[1]: ForInStatement[385,412]
        left: VariableDeclaration[390,399] kind="var"
          declarations: VariableDeclarator[394,399]
            id: Identifier[394,395] name="k"
            init: Literal[398,399] value=1 raw="1"
        right: Identifier[403,404] name="x"
        body: ExpressionStatement[406,412]
          expression: CallExpression[406,412]
            callee: Identifier[406,409] name="use"
            arguments: Identifier[410,411] name="k"
  body[7]: FunctionDeclaration[415,470]
    id: Identifier[424,425] name="i"
    params: Identifier[426,427] name="o"
    body: BlockStatement[429,470]
      body[0]: VariableDeclaration[431,437] kind="var"
        declarations: VariableDeclarator[435,436]
          id: Identifier[435,436] name="x"
      body[1]: ExpressionStatement[438,446]
        expression: AssignmentExpression[438,445] operator="="
          left: Identifier[438,439] name="x"
          right: CallExpression[442,445]
            callee: Identifier[442,443] name="g"
      body[2]: ForInStatement[447,468]
        left: MemberExpression[452,455]
          object: Identifier[452,453] name="o"
          property: Identifier[454,455] name="k"
        right: Identifier[459,460] name="x"
        body: ExpressionStatement[462,468]
          expression: CallExpression[462,468]
            callee: Identifier[462,465] name="use"
            arguments: Identifier[466,467] name="o"
  body[8]: FunctionDeclaration[471,532]
    id: Identifier[480,481] name="j"
    body: BlockStatement[484,532]
      body[0]: VariableDeclaration[486,498] kind="let"
        declarations: VariableDeclarator[490,497]
          id: Identifier[490,491] name="x"
          init: CallExpression[494,497]
            callee: Identifier[494,495] name="g"
      body[1]: ForStatement[499,530]
        init: VariableDeclaration[504,519] kind="let"
          declarations: VariableDeclarator[508,519]
            id: Identifier[508,509] name="i"
            init: ArrowFunctionExpression[512,519] expression
              body: Identifier[518,519] name="x"
        body: ExpressionStatement[524,530]
          expression: CallExpression[524,530]
            callee: Identifier[524,527] name="use"
            arguments: Identifier[528,529] name="i"
  body[9]: FunctionDeclaration[533,590]
    id: Identifier[542,543] name="k"
    body: BlockStatement[546,590]
      body[0]: VariableDeclaration[548,560] kind="let"
        declarations: VariableDeclarator[552,559]
          id: Identifier[552,553] name="x"
          init: CallExpression[556,559]
            callee: Identifier[556,557] name="g"
      body[1]: ForOfStatement[561,588]
        left: VariableDeclaration[566,575] kind="const"
          declarations: VariableDeclarator[572,575]
            id: ArrayPattern[572,575]
              elements: Identifier[573,574] name="a"
        right: Identifier[579,580] name="x"
        body: ExpressionStatement[582,588]
          expression: CallExpression[582,588]
            callee: Identifier[582,585] name="use"
            arguments: Identifier[586,587] name="a"
  body[10]: FunctionDeclaration[591,646]
    id: Identifier[600,601] name="l"
    body: BlockStatement[604,646]
      body[0]: VariableDeclaration[606,621] kind="var"
        declarations[0]: VariableDeclarator[610,611]
          id: Identifier[610,611] name="i"
        declarations[1]: VariableDeclarator[613,620]
          id: Identifier[613,614] name="x"
          init: CallExpression[617,620]
            callee: Identifier[617,618] name="g"
      body[1]: ForStatement[622,644]
        init: AssignmentExpression[627,632] operator="="
          left: Identifier[627,628] name="i"
          right: Identifier[631,632] name="x"
        test: Identifier[634,635] name="i"
        body: ExpressionStatement[638,644]
          expression: CallExpression[638,644]
            callee: Identifier[638,641] name="use"
            arguments: Identifier[642,643] name="i"
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (7:33)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function a(){for(var i in{})use(i)}function b(){for(var i of i)use(i)}function c(){let i=k;for(let o of i)use(o)}function d(){for(var i=j;i<9;i++)use(i)}function e(i){var o="k"in i;for(var n=o;n;)use(n)}function f(){for(let i=g();i;)use(()=>i)}function h(){var i=g();for(var o=1 in i)use(o)}function i(i){for(i.k in g())use(i)}function j(){let i=g();for(let o=()=>i;;)use(o)}function k(){let i=g();for(let[o]of i)use(o)}function l(){var i;for(i=g();i;)use(i)}
```
