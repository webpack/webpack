## tokenizes: tokens

```
comment[0,39|2,39|0,2]// name[40,41] ?[42,43] ([44,45] name[45,46] )[46,47] :[48,49] name[50,51] =>[52,54] ([55,56] name[56,57] ?[58,59] ([60,61] name[61,62] )[62,63] :[64,65] name[66,67] =>[68,70] ([71,72] name[72,73] ?[74,75] ([76,77] name[77,78] )[78,79] :[80,81] name[82,83] =>[84,86] ([87,88] name[88,89] ?[90,91] ([92,93] name[93,94] )[94,95] :[96,97] name[98,99] =>[100,102] ([103,104] name[104,105] ?[106,107] ([108,109] name[109,110] )[110,111] :[112,113] name[114,115] =>[116,118] ([119,120] name[120,121] ?[122,123] ([124,125] name[125,126] )[126,127] :[128,129] name[130,131] =>[132,134] ([135,136] name[136,137] ?[138,139] ([140,141] name[141,142] )[142,143] :[144,145] name[146,147] =>[148,150] ([151,152] name[152,153] ?[154,155] ([156,157] name[157,158] )[158,159] :[160,161] name[162,163] =>[164,166] ([167,168] name[168,169] ?[170,171] ([172,173] name[173,174] )[174,175] :[176,177] name[178,179] =>[180,182] ([183,184] name[184,185] ?[186,187] ([188,189] name[189,190] )[190,191] :[192,193] name[194,195] =>[196,198] ([199,200] name[200,201] ?[202,203] ([204,205] name[205,206] )[206,207] :[208,209] name[210,211] =>[212,214] ([215,216] name[216,217] ?[218,219] ([220,221] name[221,222] )[222,223] :[224,225] name[226,227] =>[228,230] ([231,232] name[232,233] ?[234,235] ([236,237] name[237,238] )[238,239] :[240,241] name[242,243] =>[244,246] ([247,248] name[248,249] ?[250,251] ([252,253] name[253,254] )[254,255] :[256,257] name[258,259] =>[260,262] ([263,264] name[264,265] ?[266,267] ([268,269] name[269,270] )[270,271] :[272,273] name[274,275] =>[276,278] ([279,280] name[280,281] ?[282,283] ([284,285] name[285,286] )[286,287] :[288,289] name[290,291] =>[292,294] ([295,296] name[296,297] ?[298,299] ([300,301] name[301,302] )[302,303] :[304,305] name[306,307] =>[308,310] ([311,312] name[312,313] ?[314,315] ([316,317] name[317,318] )[318,319] :[320,321] name[322,323] =>[324,326] ([327,328] name[328,329] ?[330,331] ([332,333] name[333,334] )[334,335] :[336,337] name[338,339] =>[340,342] ([343,344] name[344,345] ?[346,347] ([348,349] name[349,350] )[350,351] :[352,353] name[354,355] =>[356,358] ([359,360] name[360,361] ?[362,363] ([364,365] name[365,366] )[366,367] :[368,369] name[370,371] =>[372,374] ([375,376] name[376,377] ?[378,379] ([380,381] name[381,382] )[382,383] :[384,385] name[386,387] =>[388,390] ([391,392] name[392,393] ?[394,395] ([396,397] name[397,398] )[398,399] :[400,401] name[402,403] =>[404,406] ([407,408] name[408,409] ?[410,411] ([412,413] name[413,414] )[414,415] :[416,417] name[418,419] =>[420,422] ([423,424] name[424,425] ?[426,427] ([428,429] name[429,430] )[430,431] :[432,433] name[434,435] =>[436,438] ([439,440] name[440,441] )[441,442] )[442,443] )[443,444] )[444,445] )[445,446] )[446,447] )[447,448] )[448,449] )[449,450] )[450,451] )[451,452] )[452,453] )[453,454] )[454,455] )[455,456] )[456,457] )[457,458] )[458,459] )[459,460] )[460,461] )[461,462] )[462,463] )[463,464] )[464,465] )[465,466] ;[466,467] end=468
```

## parses: tree

```
Program[0,468] sourceType="module"
  body: ExpressionStatement[40,467]
    expression: ConditionalExpression[40,466]
      test: Identifier[40,41] name="a"
      consequent: Identifier[45,46] name="b"
      alternate: ArrowFunctionExpression[50,466] expression
        params: Identifier[50,51] name="c"
        body: ConditionalExpression[56,465]
          test: Identifier[56,57] name="a"
          consequent: Identifier[61,62] name="b"
          alternate: ArrowFunctionExpression[66,465] expression
            params: Identifier[66,67] name="c"
            body: ConditionalExpression[72,464]
              test: Identifier[72,73] name="a"
              consequent: Identifier[77,78] name="b"
              alternate: ArrowFunctionExpression[82,464] expression
                params: Identifier[82,83] name="c"
                body: ConditionalExpression[88,463]
                  test: Identifier[88,89] name="a"
                  consequent: Identifier[93,94] name="b"
                  alternate: ArrowFunctionExpression[98,463] expression
                    params: Identifier[98,99] name="c"
                    body: ConditionalExpression[104,462]
                      test: Identifier[104,105] name="a"
                      consequent: Identifier[109,110] name="b"
                      alternate: ArrowFunctionExpression[114,462] expression
                        params: Identifier[114,115] name="c"
                        body: ConditionalExpression[120,461]
                          test: Identifier[120,121] name="a"
                          consequent: Identifier[125,126] name="b"
                          alternate: ArrowFunctionExpression[130,461] expression
                            params: Identifier[130,131] name="c"
                            body: ConditionalExpression[136,460]
                              test: Identifier[136,137] name="a"
                              consequent: Identifier[141,142] name="b"
                              alternate: ArrowFunctionExpression[146,460] expression
                                params: Identifier[146,147] name="c"
                                body: ConditionalExpression[152,459]
                                  test: Identifier[152,153] name="a"
                                  consequent: Identifier[157,158] name="b"
                                  alternate: ArrowFunctionExpression[162,459] expression
                                    params: Identifier[162,163] name="c"
                                    body: ConditionalExpression[168,458]
                                      test: Identifier[168,169] name="a"
                                      consequent: Identifier[173,174] name="b"
                                      alternate: ArrowFunctionExpression[178,458] expression
                                        params: Identifier[178,179] name="c"
                                        body: ConditionalExpression[184,457]
                                          test: Identifier[184,185] name="a"
                                          consequent: Identifier[189,190] name="b"
                                          alternate: ArrowFunctionExpression[194,457] expression
                                            params: Identifier[194,195] name="c"
                                            body: ConditionalExpression[200,456]
                                              test: Identifier[200,201] name="a"
                                              consequent: Identifier[205,206] name="b"
                                              alternate: ArrowFunctionExpression[210,456] expression
                                                params: Identifier[210,211] name="c"
                                                body: ConditionalExpression[216,455]
                                                  test: Identifier[216,217] name="a"
                                                  consequent: Identifier[221,222] name="b"
                                                  alternate: ArrowFunctionExpression[226,455] expression
                                                    params: Identifier[226,227] name="c"
                                                    body: ConditionalExpression[232,454]
                                                      test: Identifier[232,233] name="a"
                                                      consequent: Identifier[237,238] name="b"
                                                      alternate: ArrowFunctionExpression[242,454] expression
                                                        params: Identifier[242,243] name="c"
                                                        body: ConditionalExpression[248,453]
                                                          test: Identifier[248,249] name="a"
                                                          consequent: Identifier[253,254] name="b"
                                                          alternate: ArrowFunctionExpression[258,453] expression
                                                            params: Identifier[258,259] name="c"
                                                            body: ConditionalExpression[264,452]
                                                              test: Identifier[264,265] name="a"
                                                              consequent: Identifier[269,270] name="b"
                                                              alternate: ArrowFunctionExpression[274,452] expression
                                                                params: Identifier[274,275] name="c"
                                                                body: ConditionalExpression[280,451]
                                                                  test: Identifier[280,281] name="a"
                                                                  consequent: Identifier[285,286] name="b"
                                                                  alternate: ArrowFunctionExpression[290,451] expression
                                                                    params: Identifier[290,291] name="c"
                                                                    body: ConditionalExpression[296,450]
                                                                      test: Identifier[296,297] name="a"
                                                                      consequent: Identifier[301,302] name="b"
                                                                      alternate: ArrowFunctionExpression[306,450] expression
                                                                        params: Identifier[306,307] name="c"
                                                                        body: ConditionalExpression[312,449]
                                                                          test: Identifier[312,313] name="a"
                                                                          consequent: Identifier[317,318] name="b"
                                                                          alternate: ArrowFunctionExpression[322,449] expression
                                                                            params: Identifier[322,323] name="c"
                                                                            body: ConditionalExpression[328,448]
                                                                              test: Identifier[328,329] name="a"
                                                                              consequent: Identifier[333,334] name="b"
                                                                              alternate: ArrowFunctionExpression[338,448] expression
                                                                                params: Identifier[338,339] name="c"
                                                                                body: ConditionalExpression[344,447]
                                                                                  test: Identifier[344,345] name="a"
                                                                                  consequent: Identifier[349,350] name="b"
                                                                                  alternate: ArrowFunctionExpression[354,447] expression
                                                                                    params: Identifier[354,355] name="c"
                                                                                    body: ConditionalExpression[360,446]
                                                                                      test: Identifier[360,361] name="a"
                                                                                      consequent: Identifier[365,366] name="b"
                                                                                      alternate: ArrowFunctionExpression[370,446] expression
                                                                                        params: Identifier[370,371] name="c"
                                                                                        body: ConditionalExpression[376,445]
                                                                                          test: Identifier[376,377] name="a"
                                                                                          consequent: Identifier[381,382] name="b"
                                                                                          alternate: ArrowFunctionExpression[386,445] expression
                                                                                            params: Identifier[386,387] name="c"
                                                                                            body: ConditionalExpression[392,444]
                                                                                              test: Identifier[392,393] name="a"
                                                                                              consequent: Identifier[397,398] name="b"
                                                                                              alternate: ArrowFunctionExpression[402,444] expression
                                                                                                params: Identifier[402,403] name="c"
                                                                                                body: ConditionalExpression[408,443]
                                                                                                  test: Identifier[408,409] name="a"
                                                                                                  consequent: Identifier[413,414] name="b"
                                                                                                  alternate: ArrowFunctionExpression[418,443] expression
                                                                                                    params: Identifier[418,419] name="c"
                                                                                                    body: ConditionalExpression[424,442]
                                                                                                      test: Identifier[424,425] name="a"
                                                                                                      consequent: Identifier[429,430] name="b"
                                                                                                      alternate: ArrowFunctionExpression[434,442] expression
                                                                                                        params: Identifier[434,435] name="c"
                                                                                                        body: Identifier[440,441] name="d"
```

## prints {"mode":"beautify"}: code

```
a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (
  c
) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (
  c
) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (
  c
) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (
  c
) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (c) => a ? b : (
  c
) => d;
```

## prints {"mode":"minify"}: code

```
a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>a?b:c=>d;
```

## prints {"mode":"copy"}: code

```
// This must not take exponential time.
a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (a ? (b) : c => (d)))))))))))))))))))))))));

```
