## tokenizes: tokens

```
name[0,6] ([6,7] name[7,39] .[39,40] name[40,57] ([57,58] )[58,59] )[59,60] .[60,61] name[61,68] ([68,69] [[72,73] num[73,74] ,[74,75] num[76,77] ,[77,78] num[79,80] ,[80,81] num[82,83] ,[83,84] num[85,86] ][86,87] )[88,89] ;[89,90] name[92,98] ([98,99] name[99,131] .[131,132] name[132,153] ([153,154] )[154,155] )[155,156] .[156,157] name[157,164] ([164,165] [[168,169] num[172,174] ,[174,175] num[175,177] ,[177,178] num[178,180] ,[180,181] num[181,183] ,[183,184] num[184,186] ,[186,187] num[187,189] ,[189,190] num[190,192] ,[192,193] num[193,195] ,[195,196] num[196,198] ,[198,199] num[199,201] ,[201,202] num[202,204] ,[204,205] num[205,207] ,[207,208] num[208,210] ,[210,211] num[211,213] ,[213,214] num[214,216] ,[216,217] num[217,219] ,[219,220] num[220,222] ,[222,223] num[223,225] ,[225,226] num[226,228] ,[228,229] num[229,231] ,[231,232] num[232,234] ,[234,235] num[235,237] ,[237,238] num[238,240] ,[240,241] num[241,243] ,[243,244] num[247,249] ,[249,250] num[250,252] ,[252,253] num[253,255] ,[255,256] num[256,258] ,[258,259] num[259,261] ,[261,262] num[262,264] ,[264,265] num[265,267] ,[267,268] num[268,270] ,[270,271] num[271,273] ,[273,274] num[274,276] ,[276,277] num[277,279] ,[279,280] num[280,282] ,[282,283] num[283,284] ,[284,285] num[285,287] ,[287,288] num[288,290] ,[290,291] num[291,293] ,[293,294] num[294,296] ,[296,297] num[297,299] ,[299,300] num[300,302] ,[302,303] num[303,305] ,[305,306] num[306,308] ,[308,309] num[309,311] ,[311,312] num[312,314] ,[314,315] num[315,317] ,[317,318] num[321,323] ,[323,324] num[324,326] ,[326,327] num[327,328] ,[328,329] num[329,331] ,[331,332] num[332,334] ,[334,335] num[335,337] ,[337,338] num[338,340] ,[340,341] num[341,343] ,[343,344] num[344,346] ,[346,347] num[347,349] ,[349,350] num[350,352] ,[352,353] num[353,355] ,[355,356] num[356,358] ,[358,359] num[359,361] ,[361,362] num[362,364] ,[364,365] num[365,367] ,[367,368] num[368,370] ,[370,371] num[371,373] ,[373,374] num[374,376] ,[376,377] num[377,379] ,[379,380] num[380,382] ,[382,383] num[383,385] ,[385,386] num[386,387] ,[387,388] num[388,390] ,[390,391] num[391,392] ,[392,393] num[396,398] ,[398,399] num[399,400] ,[400,401] num[401,403] ,[403,404] num[404,406] ,[406,407] num[407,409] ,[409,410] num[410,412] ,[412,413] num[413,415] ,[415,416] num[416,418] ,[418,419] num[419,421] ,[421,422] num[422,424] ,[424,425] num[425,427] ,[427,428] num[428,430] ,[430,431] num[431,433] ,[433,434] num[434,436] ,[436,437] num[437,439] ,[439,440] num[440,442] ,[442,443] num[443,445] ,[445,446] num[446,448] ,[448,449] num[449,451] ,[451,452] num[452,454] ,[454,455] num[455,457] ,[457,458] num[458,460] ,[460,461] num[461,463] ,[463,464] num[464,466] ,[466,467] num[470,472] ,[472,473] num[473,475] ,[475,476] num[476,478] ][480,481] )[482,483] ;[483,484] end=485
```

## parses: tree

```
Program[0,485] sourceType="module"
  body[0]: ExpressionStatement[0,90]
    expression: CallExpression[0,89]
      callee: MemberExpression[0,68]
        object: CallExpression[0,60]
          callee: Identifier[0,6] name="expect"
          arguments: CallExpression[7,59]
            callee: MemberExpression[7,57]
              object: Identifier[7,39] name="bifornCringerMoshedPerplexSawder"
              property: Identifier[40,57] name="getArrayOfNumbers"
        property: Identifier[61,68] name="toEqual"
      arguments: ArrayExpression[72,87]
        elements[0]: Literal[73,74] value=1 raw="1"
        elements[1]: Literal[76,77] value=2 raw="2"
        elements[2]: Literal[79,80] value=3 raw="3"
        elements[3]: Literal[82,83] value=4 raw="4"
        elements[4]: Literal[85,86] value=5 raw="5"
  body[1]: ExpressionStatement[92,484]
    expression: CallExpression[92,483]
      callee: MemberExpression[92,164]
        object: CallExpression[92,156]
          callee: Identifier[92,98] name="expect"
          arguments: CallExpression[99,155]
            callee: MemberExpression[99,153]
              object: Identifier[99,131] name="bifornCringerMoshedPerplexSawder"
              property: Identifier[132,153] name="getLongArrayOfNumbers"
        property: Identifier[157,164] name="toEqual"
      arguments: ArrayExpression[168,481]
        elements[0]: Literal[172,174] value=66 raw="66"
        elements[1]: Literal[175,177] value=57 raw="57"
        elements[2]: Literal[178,180] value=45 raw="45"
        elements[3]: Literal[181,183] value=47 raw="47"
        elements[4]: Literal[184,186] value=33 raw="33"
        elements[5]: Literal[187,189] value=53 raw="53"
        elements[6]: Literal[190,192] value=82 raw="82"
        elements[7]: Literal[193,195] value=81 raw="81"
        elements[8]: Literal[196,198] value=76 raw="76"
        elements[9]: Literal[199,201] value=78 raw="78"
        elements[10]: Literal[202,204] value=10 raw="10"
        elements[11]: Literal[205,207] value=78 raw="78"
        elements[12]: Literal[208,210] value=15 raw="15"
        elements[13]: Literal[211,213] value=98 raw="98"
        elements[14]: Literal[214,216] value=24 raw="24"
        elements[15]: Literal[217,219] value=29 raw="29"
        elements[16]: Literal[220,222] value=32 raw="32"
        elements[17]: Literal[223,225] value=27 raw="27"
        elements[18]: Literal[226,228] value=28 raw="28"
        elements[19]: Literal[229,231] value=76 raw="76"
        elements[20]: Literal[232,234] value=41 raw="41"
        elements[21]: Literal[235,237] value=65 raw="65"
        elements[22]: Literal[238,240] value=84 raw="84"
        elements[23]: Literal[241,243] value=35 raw="35"
        elements[24]: Literal[247,249] value=97 raw="97"
        elements[25]: Literal[250,252] value=90 raw="90"
        elements[26]: Literal[253,255] value=75 raw="75"
        elements[27]: Literal[256,258] value=24 raw="24"
        elements[28]: Literal[259,261] value=88 raw="88"
        elements[29]: Literal[262,264] value=45 raw="45"
        elements[30]: Literal[265,267] value=23 raw="23"
        elements[31]: Literal[268,270] value=75 raw="75"
        elements[32]: Literal[271,273] value=63 raw="63"
        elements[33]: Literal[274,276] value=86 raw="86"
        elements[34]: Literal[277,279] value=24 raw="24"
        elements[35]: Literal[280,282] value=39 raw="39"
        elements[36]: Literal[283,284] value=9 raw="9"
        elements[37]: Literal[285,287] value=51 raw="51"
        elements[38]: Literal[288,290] value=33 raw="33"
        elements[39]: Literal[291,293] value=40 raw="40"
        elements[40]: Literal[294,296] value=58 raw="58"
        elements[41]: Literal[297,299] value=17 raw="17"
        elements[42]: Literal[300,302] value=49 raw="49"
        elements[43]: Literal[303,305] value=86 raw="86"
        elements[44]: Literal[306,308] value=63 raw="63"
        elements[45]: Literal[309,311] value=59 raw="59"
        elements[46]: Literal[312,314] value=97 raw="97"
        elements[47]: Literal[315,317] value=91 raw="91"
        elements[48]: Literal[321,323] value=98 raw="98"
        elements[49]: Literal[324,326] value=99 raw="99"
        elements[50]: Literal[327,328] value=5 raw="5"
        elements[51]: Literal[329,331] value=69 raw="69"
        elements[52]: Literal[332,334] value=51 raw="51"
        elements[53]: Literal[335,337] value=44 raw="44"
        elements[54]: Literal[338,340] value=34 raw="34"
        elements[55]: Literal[341,343] value=69 raw="69"
        elements[56]: Literal[344,346] value=17 raw="17"
        elements[57]: Literal[347,349] value=91 raw="91"
        elements[58]: Literal[350,352] value=27 raw="27"
        elements[59]: Literal[353,355] value=83 raw="83"
        elements[60]: Literal[356,358] value=26 raw="26"
        elements[61]: Literal[359,361] value=34 raw="34"
        elements[62]: Literal[362,364] value=93 raw="93"
        elements[63]: Literal[365,367] value=29 raw="29"
        elements[64]: Literal[368,370] value=66 raw="66"
        elements[65]: Literal[371,373] value=88 raw="88"
        elements[66]: Literal[374,376] value=49 raw="49"
        elements[67]: Literal[377,379] value=33 raw="33"
        elements[68]: Literal[380,382] value=49 raw="49"
        elements[69]: Literal[383,385] value=73 raw="73"
        elements[70]: Literal[386,387] value=9 raw="9"
        elements[71]: Literal[388,390] value=81 raw="81"
        elements[72]: Literal[391,392] value=4 raw="4"
        elements[73]: Literal[396,398] value=36 raw="36"
        elements[74]: Literal[399,400] value=5 raw="5"
        elements[75]: Literal[401,403] value=14 raw="14"
        elements[76]: Literal[404,406] value=43 raw="43"
        elements[77]: Literal[407,409] value=31 raw="31"
        elements[78]: Literal[410,412] value=86 raw="86"
        elements[79]: Literal[413,415] value=27 raw="27"
        elements[80]: Literal[416,418] value=39 raw="39"
        elements[81]: Literal[419,421] value=75 raw="75"
        elements[82]: Literal[422,424] value=98 raw="98"
        elements[83]: Literal[425,427] value=99 raw="99"
        elements[84]: Literal[428,430] value=55 raw="55"
        elements[85]: Literal[431,433] value=19 raw="19"
        elements[86]: Literal[434,436] value=39 raw="39"
        elements[87]: Literal[437,439] value=21 raw="21"
        elements[88]: Literal[440,442] value=85 raw="85"
        elements[89]: Literal[443,445] value=86 raw="86"
        elements[90]: Literal[446,448] value=46 raw="46"
        elements[91]: Literal[449,451] value=82 raw="82"
        elements[92]: Literal[452,454] value=11 raw="11"
        elements[93]: Literal[455,457] value=44 raw="44"
        elements[94]: Literal[458,460] value=48 raw="48"
        elements[95]: Literal[461,463] value=77 raw="77"
        elements[96]: Literal[464,466] value=35 raw="35"
        elements[97]: Literal[470,472] value=48 raw="48"
        elements[98]: Literal[473,475] value=78 raw="78"
        elements[99]: Literal[476,478] value=97 raw="97"
```

## prints {"mode":"beautify"}: code

```
expect(bifornCringerMoshedPerplexSawder.getArrayOfNumbers()).toEqual(
  [1, 2, 3, 4, 5]
);

expect(bifornCringerMoshedPerplexSawder.getLongArrayOfNumbers()).toEqual(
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
  ]
);
```

## prints {"mode":"minify"}: code

```
expect(bifornCringerMoshedPerplexSawder.getArrayOfNumbers()).toEqual([1,2,3,4,5]);expect(bifornCringerMoshedPerplexSawder.getLongArrayOfNumbers()).toEqual([66,57,45,47,33,53,82,81,76,78,10,78,15,98,24,29,32,27,28,76,41,65,84,35,97,90,75,24,88,45,23,75,63,86,24,39,9,51,33,40,58,17,49,86,63,59,97,91,98,99,5,69,51,44,34,69,17,91,27,83,26,34,93,29,66,88,49,33,49,73,9,81,4,36,5,14,43,31,86,27,39,75,98,99,55,19,39,21,85,86,46,82,11,44,48,77,35,48,78,97]);
```

## prints {"mode":"copy"}: code

```
expect(bifornCringerMoshedPerplexSawder.getArrayOfNumbers()).toEqual(
  [1, 2, 3, 4, 5]
);

expect(bifornCringerMoshedPerplexSawder.getLongArrayOfNumbers()).toEqual(
  [
		66,57,45,47,33,53,82,81,76,78,10,78,15,98,24,29,32,27,28,76,41,65,84,35,
		97,90,75,24,88,45,23,75,63,86,24,39,9,51,33,40,58,17,49,86,63,59,97,91,
		98,99,5,69,51,44,34,69,17,91,27,83,26,34,93,29,66,88,49,33,49,73,9,81,4,
		36,5,14,43,31,86,27,39,75,98,99,55,19,39,21,85,86,46,82,11,44,48,77,35,
		48,78,97
	]
);

```
