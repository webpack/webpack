## tokenizes: tokens

```
comment[0,76|2,76|0,2]// comment[77,133|79,133|77,79]// name[134,135] ?[136,137] ([138,139] name[139,140] )[140,141] :[142,143] name[144,145] =>[146,148] name[149,150] ?[151,152] ([153,154] name[154,155] )[155,156] :[157,158] name[159,160] =>[161,163] name[164,165] ?[166,167] ([168,169] name[169,170] )[170,171] :[172,173] name[174,175] =>[176,178] name[179,180] ?[181,182] ([183,184] name[184,185] )[185,186] :[187,188] name[189,190] =>[191,193] name[194,195] ?[196,197] ([198,199] name[199,200] )[200,201] :[202,203] name[204,205] =>[206,208] name[209,210] ?[211,212] ([213,214] name[214,215] )[215,216] :[217,218] name[219,220] =>[221,223] name[224,225] ?[226,227] ([228,229] name[229,230] )[230,231] :[232,233] name[234,235] =>[236,238] name[239,240] ?[241,242] ([243,244] name[244,245] )[245,246] :[247,248] name[249,250] =>[251,253] name[254,255] ?[256,257] ([258,259] name[259,260] )[260,261] :[262,263] name[264,265] =>[266,268] name[269,270] ?[271,272] ([273,274] name[274,275] )[275,276] :[277,278] name[279,280] =>[281,283] name[284,285] ?[286,287] ([288,289] name[289,290] )[290,291] :[292,293] name[294,295] =>[296,298] name[299,300] ?[301,302] ([303,304] name[304,305] )[305,306] :[307,308] name[309,310] =>[311,313] name[314,315] ?[316,317] ([318,319] name[319,320] )[320,321] :[322,323] name[324,325] =>[326,328] name[329,330] ?[331,332] ([333,334] name[334,335] )[335,336] :[337,338] name[339,340] =>[341,343] name[344,345] ?[346,347] ([348,349] name[349,350] )[350,351] :[352,353] name[354,355] =>[356,358] name[359,360] ?[361,362] ([363,364] name[364,365] )[365,366] :[367,368] name[369,370] =>[371,373] name[374,375] ?[376,377] ([378,379] name[379,380] )[380,381] :[382,383] name[384,385] =>[386,388] name[389,390] ?[391,392] ([393,394] name[394,395] )[395,396] :[397,398] name[399,400] =>[401,403] name[404,405] ?[406,407] ([408,409] name[409,410] )[410,411] :[412,413] name[414,415] =>[416,418] name[419,420] ?[421,422] ([423,424] name[424,425] )[425,426] :[427,428] name[429,430] =>[431,433] name[434,435] ?[436,437] ([438,439] name[439,440] )[440,441] :[442,443] name[444,445] =>[446,448] name[449,450] ?[451,452] ([453,454] name[454,455] )[455,456] :[457,458] name[459,460] =>[461,463] name[464,465] ?[466,467] ([468,469] name[469,470] )[470,471] :[472,473] name[474,475] =>[476,478] name[479,480] ?[481,482] ([483,484] name[484,485] )[485,486] :[487,488] name[489,490] =>[491,493] name[494,495] ?[496,497] ([498,499] name[499,500] )[500,501] :[502,503] name[504,505] =>[506,508] name[509,510] ;[510,511] end=512
```

## parses: tree

```
Program[0,512] sourceType="module"
  body: ExpressionStatement[134,511]
    expression: ConditionalExpression[134,510]
      test: Identifier[134,135] name="a"
      consequent: Identifier[139,140] name="b"
      alternate: ArrowFunctionExpression[144,510] expression
        params: Identifier[144,145] name="c"
        body: ConditionalExpression[149,510]
          test: Identifier[149,150] name="a"
          consequent: Identifier[154,155] name="b"
          alternate: ArrowFunctionExpression[159,510] expression
            params: Identifier[159,160] name="c"
            body: ConditionalExpression[164,510]
              test: Identifier[164,165] name="a"
              consequent: Identifier[169,170] name="b"
              alternate: ArrowFunctionExpression[174,510] expression
                params: Identifier[174,175] name="c"
                body: ConditionalExpression[179,510]
                  test: Identifier[179,180] name="a"
                  consequent: Identifier[184,185] name="b"
                  alternate: ArrowFunctionExpression[189,510] expression
                    params: Identifier[189,190] name="c"
                    body: ConditionalExpression[194,510]
                      test: Identifier[194,195] name="a"
                      consequent: Identifier[199,200] name="b"
                      alternate: ArrowFunctionExpression[204,510] expression
                        params: Identifier[204,205] name="c"
                        body: ConditionalExpression[209,510]
                          test: Identifier[209,210] name="a"
                          consequent: Identifier[214,215] name="b"
                          alternate: ArrowFunctionExpression[219,510] expression
                            params: Identifier[219,220] name="c"
                            body: ConditionalExpression[224,510]
                              test: Identifier[224,225] name="a"
                              consequent: Identifier[229,230] name="b"
                              alternate: ArrowFunctionExpression[234,510] expression
                                params: Identifier[234,235] name="c"
                                body: ConditionalExpression[239,510]
                                  test: Identifier[239,240] name="a"
                                  consequent: Identifier[244,245] name="b"
                                  alternate: ArrowFunctionExpression[249,510] expression
                                    params: Identifier[249,250] name="c"
                                    body: ConditionalExpression[254,510]
                                      test: Identifier[254,255] name="a"
                                      consequent: Identifier[259,260] name="b"
                                      alternate: ArrowFunctionExpression[264,510] expression
                                        params: Identifier[264,265] name="c"
                                        body: ConditionalExpression[269,510]
                                          test: Identifier[269,270] name="a"
                                          consequent: Identifier[274,275] name="b"
                                          alternate: ArrowFunctionExpression[279,510] expression
                                            params: Identifier[279,280] name="c"
                                            body: ConditionalExpression[284,510]
                                              test: Identifier[284,285] name="a"
                                              consequent: Identifier[289,290] name="b"
                                              alternate: ArrowFunctionExpression[294,510] expression
                                                params: Identifier[294,295] name="c"
                                                body: ConditionalExpression[299,510]
                                                  test: Identifier[299,300] name="a"
                                                  consequent: Identifier[304,305] name="b"
                                                  alternate: ArrowFunctionExpression[309,510] expression
                                                    params: Identifier[309,310] name="c"
                                                    body: ConditionalExpression[314,510]
                                                      test: Identifier[314,315] name="a"
                                                      consequent: Identifier[319,320] name="b"
                                                      alternate: ArrowFunctionExpression[324,510] expression
                                                        params: Identifier[324,325] name="c"
                                                        body: ConditionalExpression[329,510]
                                                          test: Identifier[329,330] name="a"
                                                          consequent: Identifier[334,335] name="b"
                                                          alternate: ArrowFunctionExpression[339,510] expression
                                                            params: Identifier[339,340] name="c"
                                                            body: ConditionalExpression[344,510]
                                                              test: Identifier[344,345] name="a"
                                                              consequent: Identifier[349,350] name="b"
                                                              alternate: ArrowFunctionExpression[354,510] expression
                                                                params: Identifier[354,355] name="c"
                                                                body: ConditionalExpression[359,510]
                                                                  test: Identifier[359,360] name="a"
                                                                  consequent: Identifier[364,365] name="b"
                                                                  alternate: ArrowFunctionExpression[369,510] expression
                                                                    params: Identifier[369,370] name="c"
                                                                    body: ConditionalExpression[374,510]
                                                                      test: Identifier[374,375] name="a"
                                                                      consequent: Identifier[379,380] name="b"
                                                                      alternate: ArrowFunctionExpression[384,510] expression
                                                                        params: Identifier[384,385] name="c"
                                                                        body: ConditionalExpression[389,510]
                                                                          test: Identifier[389,390] name="a"
                                                                          consequent: Identifier[394,395] name="b"
                                                                          alternate: ArrowFunctionExpression[399,510] expression
                                                                            params: Identifier[399,400] name="c"
                                                                            body: ConditionalExpression[404,510]
                                                                              test: Identifier[404,405] name="a"
                                                                              consequent: Identifier[409,410] name="b"
                                                                              alternate: ArrowFunctionExpression[414,510] expression
                                                                                params: Identifier[414,415] name="c"
                                                                                body: ConditionalExpression[419,510]
                                                                                  test: Identifier[419,420] name="a"
                                                                                  consequent: Identifier[424,425] name="b"
                                                                                  alternate: ArrowFunctionExpression[429,510] expression
                                                                                    params: Identifier[429,430] name="c"
                                                                                    body: ConditionalExpression[434,510]
                                                                                      test: Identifier[434,435] name="a"
                                                                                      consequent: Identifier[439,440] name="b"
                                                                                      alternate: ArrowFunctionExpression[444,510] expression
                                                                                        params: Identifier[444,445] name="c"
                                                                                        body: ConditionalExpression[449,510]
                                                                                          test: Identifier[449,450] name="a"
                                                                                          consequent: Identifier[454,455] name="b"
                                                                                          alternate: ArrowFunctionExpression[459,510] expression
                                                                                            params: Identifier[459,460] name="c"
                                                                                            body: ConditionalExpression[464,510]
                                                                                              test: Identifier[464,465] name="a"
                                                                                              consequent: Identifier[469,470] name="b"
                                                                                              alternate: ArrowFunctionExpression[474,510] expression
                                                                                                params: Identifier[474,475] name="c"
                                                                                                body: ConditionalExpression[479,510]
                                                                                                  test: Identifier[479,480] name="a"
                                                                                                  consequent: Identifier[484,485] name="b"
                                                                                                  alternate: ArrowFunctionExpression[489,510] expression
                                                                                                    params: Identifier[489,490] name="c"
                                                                                                    body: ConditionalExpression[494,510]
                                                                                                      test: Identifier[494,495] name="a"
                                                                                                      consequent: Identifier[499,500] name="b"
                                                                                                      alternate: ArrowFunctionExpression[504,510] expression
                                                                                                        params: Identifier[504,505] name="c"
                                                                                                        body: Identifier[509,510] name="d"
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
// Each arrow function is not followed by `:`, so it is parsed again without
// the return type. This must not take exponential time.
a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => a ? (b) : c => d;

```
