## tokenizes: tokens

```
name[0,26] .[26,27] name[27,59] .[59,60] name[60,74] =[75,76] [[77,78] num[81,82] ,[82,83] num[86,87] ,[87,88] num[91,92] ,[92,93] num[96,97] ,[97,98] num[101,102] ][103,104] ;[104,105] name[107,133] .[133,134] name[134,166] .[166,167] name[167,182] =[183,184] [[185,186] num[189,191] ,[191,192] num[192,194] ,[194,195] num[195,197] ,[197,198] num[198,200] ,[200,201] num[201,203] ,[203,204] num[204,206] ,[206,207] num[207,209] ,[209,210] num[210,212] ,[212,213] num[213,215] ,[215,216] num[216,218] ,[218,219] num[219,221] ,[221,222] num[222,224] ,[224,225] num[225,227] ,[227,228] num[228,230] ,[230,231] num[231,233] ,[233,234] num[234,236] ,[236,237] num[237,239] ,[239,240] num[240,242] ,[242,243] num[243,245] ,[245,246] num[246,248] ,[248,249] num[249,251] ,[251,252] num[252,254] ,[254,255] num[255,257] ,[257,258] num[258,260] ,[260,261] num[264,266] ,[266,267] num[267,269] ,[269,270] num[270,272] ,[272,273] num[273,275] ,[275,276] num[276,278] ,[278,279] num[279,281] ,[281,282] num[282,284] ,[284,285] num[285,287] ,[287,288] num[288,290] ,[290,291] num[291,293] ,[293,294] num[294,296] ,[296,297] num[297,299] ,[299,300] num[300,301] ,[301,302] num[302,304] ,[304,305] num[305,307] ,[307,308] num[308,310] ,[310,311] num[311,313] ,[313,314] num[314,316] ,[316,317] num[317,319] ,[319,320] num[320,322] ,[322,323] num[323,325] ,[325,326] num[326,328] ,[328,329] num[329,331] ,[331,332] num[332,334] ,[334,335] num[338,340] ,[340,341] num[341,343] ,[343,344] num[344,345] ,[345,346] num[346,348] ,[348,349] num[349,351] ,[351,352] num[352,354] ,[354,355] num[355,357] ,[357,358] num[358,360] ,[360,361] num[361,363] ,[363,364] num[364,366] ,[366,367] num[367,369] ,[369,370] num[370,372] ,[372,373] num[373,375] ,[375,376] num[376,378] ,[378,379] num[379,381] ,[381,382] num[382,384] ,[384,385] num[385,387] ,[387,388] num[388,390] ,[390,391] num[391,393] ,[393,394] num[394,396] ,[396,397] num[397,399] ,[399,400] num[400,402] ,[402,403] num[403,404] ,[404,405] num[405,407] ,[407,408] num[408,409] ,[409,410] num[413,415] ,[415,416] num[416,417] ,[417,418] num[418,420] ,[420,421] num[421,423] ,[423,424] num[424,426] ,[426,427] num[427,429] ,[429,430] num[430,432] ,[432,433] num[433,435] ,[435,436] num[436,438] ,[438,439] num[439,441] ,[441,442] num[442,444] ,[444,445] num[445,447] ,[447,448] num[448,450] ,[450,451] num[451,453] ,[453,454] num[454,456] ,[456,457] num[457,459] ,[459,460] num[460,462] ,[462,463] num[463,465] ,[465,466] num[466,468] ,[468,469] num[469,471] ,[471,472] num[472,474] ,[474,475] num[475,477] ,[477,478] num[478,480] ,[480,481] num[481,483] ,[483,484] num[487,489] ,[489,490] num[490,492] ,[492,493] num[493,495] ][496,497] ;[497,498] end=499
```

## parses: tree

```
Program[0,499] sourceType="module"
  body[0]: ExpressionStatement[0,105]
    expression: AssignmentExpression[0,104] operator="="
      left: MemberExpression[0,74]
        object: MemberExpression[0,59]
          object: Identifier[0,26] name="bifornCringerMoshedPerplex"
          property: Identifier[27,59] name="bifornCringerMoshedPerplexSawder"
        property: Identifier[60,74] name="arrayOfNumbers"
      right: ArrayExpression[77,104]
        elements[0]: Literal[81,82] value=1 raw="1"
        elements[1]: Literal[86,87] value=2 raw="2"
        elements[2]: Literal[91,92] value=3 raw="3"
        elements[3]: Literal[96,97] value=4 raw="4"
        elements[4]: Literal[101,102] value=5 raw="5"
  body[1]: ExpressionStatement[107,498]
    expression: AssignmentExpression[107,497] operator="="
      left: MemberExpression[107,182]
        object: MemberExpression[107,166]
          object: Identifier[107,133] name="bifornCringerMoshedPerplex"
          property: Identifier[134,166] name="bifornCringerMoshedPerplexSawder"
        property: Identifier[167,182] name="arrayOfNumbers2"
      right: ArrayExpression[185,497]
        elements[0]: Literal[189,191] value=66 raw="66"
        elements[1]: Literal[192,194] value=57 raw="57"
        elements[2]: Literal[195,197] value=45 raw="45"
        elements[3]: Literal[198,200] value=47 raw="47"
        elements[4]: Literal[201,203] value=33 raw="33"
        elements[5]: Literal[204,206] value=53 raw="53"
        elements[6]: Literal[207,209] value=82 raw="82"
        elements[7]: Literal[210,212] value=81 raw="81"
        elements[8]: Literal[213,215] value=76 raw="76"
        elements[9]: Literal[216,218] value=78 raw="78"
        elements[10]: Literal[219,221] value=10 raw="10"
        elements[11]: Literal[222,224] value=78 raw="78"
        elements[12]: Literal[225,227] value=15 raw="15"
        elements[13]: Literal[228,230] value=98 raw="98"
        elements[14]: Literal[231,233] value=24 raw="24"
        elements[15]: Literal[234,236] value=29 raw="29"
        elements[16]: Literal[237,239] value=32 raw="32"
        elements[17]: Literal[240,242] value=27 raw="27"
        elements[18]: Literal[243,245] value=28 raw="28"
        elements[19]: Literal[246,248] value=76 raw="76"
        elements[20]: Literal[249,251] value=41 raw="41"
        elements[21]: Literal[252,254] value=65 raw="65"
        elements[22]: Literal[255,257] value=84 raw="84"
        elements[23]: Literal[258,260] value=35 raw="35"
        elements[24]: Literal[264,266] value=97 raw="97"
        elements[25]: Literal[267,269] value=90 raw="90"
        elements[26]: Literal[270,272] value=75 raw="75"
        elements[27]: Literal[273,275] value=24 raw="24"
        elements[28]: Literal[276,278] value=88 raw="88"
        elements[29]: Literal[279,281] value=45 raw="45"
        elements[30]: Literal[282,284] value=23 raw="23"
        elements[31]: Literal[285,287] value=75 raw="75"
        elements[32]: Literal[288,290] value=63 raw="63"
        elements[33]: Literal[291,293] value=86 raw="86"
        elements[34]: Literal[294,296] value=24 raw="24"
        elements[35]: Literal[297,299] value=39 raw="39"
        elements[36]: Literal[300,301] value=9 raw="9"
        elements[37]: Literal[302,304] value=51 raw="51"
        elements[38]: Literal[305,307] value=33 raw="33"
        elements[39]: Literal[308,310] value=40 raw="40"
        elements[40]: Literal[311,313] value=58 raw="58"
        elements[41]: Literal[314,316] value=17 raw="17"
        elements[42]: Literal[317,319] value=49 raw="49"
        elements[43]: Literal[320,322] value=86 raw="86"
        elements[44]: Literal[323,325] value=63 raw="63"
        elements[45]: Literal[326,328] value=59 raw="59"
        elements[46]: Literal[329,331] value=97 raw="97"
        elements[47]: Literal[332,334] value=91 raw="91"
        elements[48]: Literal[338,340] value=98 raw="98"
        elements[49]: Literal[341,343] value=99 raw="99"
        elements[50]: Literal[344,345] value=5 raw="5"
        elements[51]: Literal[346,348] value=69 raw="69"
        elements[52]: Literal[349,351] value=51 raw="51"
        elements[53]: Literal[352,354] value=44 raw="44"
        elements[54]: Literal[355,357] value=34 raw="34"
        elements[55]: Literal[358,360] value=69 raw="69"
        elements[56]: Literal[361,363] value=17 raw="17"
        elements[57]: Literal[364,366] value=91 raw="91"
        elements[58]: Literal[367,369] value=27 raw="27"
        elements[59]: Literal[370,372] value=83 raw="83"
        elements[60]: Literal[373,375] value=26 raw="26"
        elements[61]: Literal[376,378] value=34 raw="34"
        elements[62]: Literal[379,381] value=93 raw="93"
        elements[63]: Literal[382,384] value=29 raw="29"
        elements[64]: Literal[385,387] value=66 raw="66"
        elements[65]: Literal[388,390] value=88 raw="88"
        elements[66]: Literal[391,393] value=49 raw="49"
        elements[67]: Literal[394,396] value=33 raw="33"
        elements[68]: Literal[397,399] value=49 raw="49"
        elements[69]: Literal[400,402] value=73 raw="73"
        elements[70]: Literal[403,404] value=9 raw="9"
        elements[71]: Literal[405,407] value=81 raw="81"
        elements[72]: Literal[408,409] value=4 raw="4"
        elements[73]: Literal[413,415] value=36 raw="36"
        elements[74]: Literal[416,417] value=5 raw="5"
        elements[75]: Literal[418,420] value=14 raw="14"
        elements[76]: Literal[421,423] value=43 raw="43"
        elements[77]: Literal[424,426] value=31 raw="31"
        elements[78]: Literal[427,429] value=86 raw="86"
        elements[79]: Literal[430,432] value=27 raw="27"
        elements[80]: Literal[433,435] value=39 raw="39"
        elements[81]: Literal[436,438] value=75 raw="75"
        elements[82]: Literal[439,441] value=98 raw="98"
        elements[83]: Literal[442,444] value=99 raw="99"
        elements[84]: Literal[445,447] value=55 raw="55"
        elements[85]: Literal[448,450] value=19 raw="19"
        elements[86]: Literal[451,453] value=39 raw="39"
        elements[87]: Literal[454,456] value=21 raw="21"
        elements[88]: Literal[457,459] value=85 raw="85"
        elements[89]: Literal[460,462] value=86 raw="86"
        elements[90]: Literal[463,465] value=46 raw="46"
        elements[91]: Literal[466,468] value=82 raw="82"
        elements[92]: Literal[469,471] value=11 raw="11"
        elements[93]: Literal[472,474] value=44 raw="44"
        elements[94]: Literal[475,477] value=48 raw="48"
        elements[95]: Literal[478,480] value=77 raw="77"
        elements[96]: Literal[481,483] value=35 raw="35"
        elements[97]: Literal[487,489] value=48 raw="48"
        elements[98]: Literal[490,492] value=78 raw="78"
        elements[99]: Literal[493,495] value=97 raw="97"
```

## prints {"mode":"beautify"}: code

```
bifornCringerMoshedPerplex.bifornCringerMoshedPerplexSawder.arrayOfNumbers =
  [1, 2, 3, 4, 5];
bifornCringerMoshedPerplex.bifornCringerMoshedPerplexSawder.arrayOfNumbers2 =
  [
    66,
    57,
    45,
    47,
    33,
    53,
    82,
    81,
    76,
    78,
    10,
    78,
    15,
    98,
    24,
    29,
    32,
    27,
    28,
    76,
    41,
    65,
    84,
    35,
    97,
    90,
    75,
    24,
    88,
    45,
    23,
    75,
    63,
    86,
    24,
    39,
    9,
    51,
    33,
    40,
    58,
    17,
    49,
    86,
    63,
    59,
    97,
    91,
    98,
    99,
    5,
    69,
    51,
    44,
    34,
    69,
    17,
    91,
    27,
    83,
    26,
    34,
    93,
    29,
    66,
    88,
    49,
    33,
    49,
    73,
    9,
    81,
    4,
    36,
    5,
    14,
    43,
    31,
    86,
    27,
    39,
    75,
    98,
    99,
    55,
    19,
    39,
    21,
    85,
    86,
    46,
    82,
    11,
    44,
    48,
    77,
    35,
    48,
    78,
    97
  ];
```

## prints {"mode":"minify"}: code

```
bifornCringerMoshedPerplex.bifornCringerMoshedPerplexSawder.arrayOfNumbers=[1,2,3,4,5];bifornCringerMoshedPerplex.bifornCringerMoshedPerplexSawder.arrayOfNumbers2=[66,57,45,47,33,53,82,81,76,78,10,78,15,98,24,29,32,27,28,76,41,65,84,35,97,90,75,24,88,45,23,75,63,86,24,39,9,51,33,40,58,17,49,86,63,59,97,91,98,99,5,69,51,44,34,69,17,91,27,83,26,34,93,29,66,88,49,33,49,73,9,81,4,36,5,14,43,31,86,27,39,75,98,99,55,19,39,21,85,86,46,82,11,44,48,77,35,48,78,97];
```

## prints {"mode":"copy"}: code

```
bifornCringerMoshedPerplex.bifornCringerMoshedPerplexSawder.arrayOfNumbers = [
  1,
  2,
  3,
  4,
  5
];

bifornCringerMoshedPerplex.bifornCringerMoshedPerplexSawder.arrayOfNumbers2 = [
  66,57,45,47,33,53,82,81,76,78,10,78,15,98,24,29,32,27,28,76,41,65,84,35,
  97,90,75,24,88,45,23,75,63,86,24,39,9,51,33,40,58,17,49,86,63,59,97,91,
  98,99,5,69,51,44,34,69,17,91,27,83,26,34,93,29,66,88,49,33,49,73,9,81,4,
  36,5,14,43,31,86,27,39,75,98,99,55,19,39,21,85,86,46,82,11,44,48,77,35,
  48,78,97
];

```
