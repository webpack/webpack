## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,14|11,13|13,14]integer right-parenthesis[14,15] comma[15,16] whitespace[16,17] colon[17,18] function[18,28|18,27] delim[28,29] ident[29,30] right-parenthesis[30,31] comma[31,32] whitespace[32,33] colon[33,34] function[34,44|34,43] dimension[44,47|44,46|46,47]integer number[47,49]integer right-parenthesis[49,50] comma[50,51] whitespace[51,52] colon[52,53] function[53,68|53,67] dimension[68,71|68,70|70,71]integer number[71,73]integer right-parenthesis[73,74] comma[74,75] whitespace[75,76] colon[76,77] function[77,89|77,88] dimension[89,92|89,91|91,92]integer right-parenthesis[92,93] comma[93,94] whitespace[94,95] colon[95,96] function[96,113|96,112] delim[113,114] ident[114,115] number[115,117]integer right-parenthesis[117,118] comma[118,119] whitespace[119,120] colon[120,121] function[121,131|121,130] dimension[131,133|131,132|132,133]integer number[133,135]integer right-parenthesis[135,136] comma[136,137] whitespace[137,138] colon[138,139] function[139,149|139,148] ident[149,151] number[151,153]integer right-parenthesis[153,154] comma[154,155] whitespace[155,156] colon[156,157] function[157,161|157,160] colon[161,162] function[162,172|162,171] dimension[172,175|172,174|174,175]integer right-parenthesis[175,176] right-parenthesis[176,177] comma[177,178] whitespace[178,179] colon[179,180] function[180,184|180,183] colon[184,185] function[185,195|185,194] delim[195,196] ident[196,197] right-parenthesis[197,198] right-parenthesis[198,199] comma[199,200] whitespace[200,201] colon[201,202] function[202,206|202,205] colon[206,207] function[207,217|207,216] dimension[217,220|217,219|219,220]integer number[220,222]integer right-parenthesis[222,223] right-parenthesis[223,224] comma[224,225] whitespace[225,226] colon[226,227] function[227,231|227,230] colon[231,232] function[232,247|232,246] dimension[247,250|247,249|249,250]integer number[250,252]integer right-parenthesis[252,253] right-parenthesis[253,254] comma[254,255] whitespace[255,256] colon[256,257] function[257,261|257,260] colon[261,262] function[262,274|262,273] dimension[274,277|274,276|276,277]integer right-parenthesis[277,278] right-parenthesis[278,279] comma[279,280] whitespace[280,281] colon[281,282] function[282,286|282,285] colon[286,287] function[287,304|287,303] delim[304,305] ident[305,306] number[306,308]integer right-parenthesis[308,309] right-parenthesis[309,310] comma[310,311] whitespace[311,312] colon[312,313] function[313,317|313,316] colon[317,318] function[318,328|318,327] dimension[328,330|328,329|329,330]integer number[330,332]integer right-parenthesis[332,333] right-parenthesis[333,334] comma[334,335] whitespace[335,336] colon[336,337] function[337,341|337,340] colon[341,342] function[342,352|342,351] ident[352,354] number[354,356]integer right-parenthesis[356,357] right-parenthesis[357,358] whitespace[358,359] left-curly-bracket[359,360] right-curly-bracket[360,361] whitespace[361,363] colon[363,364] function[364,368|364,367] delim[368,369] whitespace[369,370] ident[370,373] right-parenthesis[373,374] comma[374,375] whitespace[375,376] colon[376,377] function[377,381|377,380] delim[381,382] ident[382,385] right-parenthesis[385,386] whitespace[386,387] left-curly-bracket[387,388] right-curly-bracket[388,389] whitespace[389,390] end=390
```

## parses: tree

```
Stylesheet[0,390]
  rules[0]: QualifiedRule[0,361] block[359,361]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="nth-child" name[1,10]
      value: Dimension[11,14] name="n" value=2 integer name[13,14] value[11,13]
    prelude[2]: Comma[15,16] value=","
    prelude[3]: Whitespace[16,17] value="\n"
    prelude[4]: Colon[17,18] value=":"
    prelude[5]: Function[18,31] name="nth-child" name[18,27]
      value[0]: Delim[28,29] value="+"
      value[1]: Ident[29,30] value="n"
    prelude[6]: Comma[31,32] value=","
    prelude[7]: Whitespace[32,33] value="\n"
    prelude[8]: Colon[33,34] value=":"
    prelude[9]: Function[34,50] name="nth-child" name[34,43]
      value[0]: Dimension[44,47] name="n" value=3 integer name[46,47] value[44,46]
      value[1]: Number[47,49] value=2 integer value[47,49]
    prelude[10]: Comma[50,51] value=","
    prelude[11]: Whitespace[51,52] value="\n"
    prelude[12]: Colon[52,53] value=":"
    prelude[13]: Function[53,74] name="nth-last-child" name[53,67]
      value[0]: Dimension[68,71] name="n" value=3 integer name[70,71] value[68,70]
      value[1]: Number[71,73] value=1 integer value[71,73]
    prelude[14]: Comma[74,75] value=","
    prelude[15]: Whitespace[75,76] value="\n"
    prelude[16]: Colon[76,77] value=":"
    prelude[17]: Function[77,93] name="nth-of-type" name[77,88]
      value: Dimension[89,92] name="n" value=2 integer name[91,92] value[89,91]
    prelude[18]: Comma[93,94] value=","
    prelude[19]: Whitespace[94,95] value="\n"
    prelude[20]: Colon[95,96] value=":"
    prelude[21]: Function[96,118] name="nth-last-of-type" name[96,112]
      value[0]: Delim[113,114] value="+"
      value[1]: Ident[114,115] value="n"
      value[2]: Number[115,117] value=3 integer value[115,117]
    prelude[22]: Comma[118,119] value=","
    prelude[23]: Whitespace[119,120] value="\n"
    prelude[24]: Colon[120,121] value=":"
    prelude[25]: Function[121,136] name="nth-child" name[121,130]
      value[0]: Dimension[131,133] name="n" value=2 integer name[132,133] value[131,132]
      value[1]: Number[133,135] value=1 integer value[133,135]
    prelude[26]: Comma[136,137] value=","
    prelude[27]: Whitespace[137,138] value="\n"
    prelude[28]: Colon[138,139] value=":"
    prelude[29]: Function[139,154] name="nth-child" name[139,148]
      value[0]: Ident[149,151] value="-n"
      value[1]: Number[151,153] value=2 integer value[151,153]
    prelude[30]: Comma[154,155] value=","
    prelude[31]: Whitespace[155,156] value="\n"
    prelude[32]: Colon[156,157] value=":"
    prelude[33]: Function[157,177] name="not" name[157,160]
      value[0]: Colon[161,162] value=":"
      value[1]: Function[162,176] name="nth-child" name[162,171]
        value: Dimension[172,175] name="n" value=2 integer name[174,175] value[172,174]
    prelude[34]: Comma[177,178] value=","
    prelude[35]: Whitespace[178,179] value="\n"
    prelude[36]: Colon[179,180] value=":"
    prelude[37]: Function[180,199] name="not" name[180,183]
      value[0]: Colon[184,185] value=":"
      value[1]: Function[185,198] name="nth-child" name[185,194]
        value[0]: Delim[195,196] value="+"
        value[1]: Ident[196,197] value="n"
    prelude[38]: Comma[199,200] value=","
    prelude[39]: Whitespace[200,201] value="\n"
    prelude[40]: Colon[201,202] value=":"
    prelude[41]: Function[202,224] name="not" name[202,205]
      value[0]: Colon[206,207] value=":"
      value[1]: Function[207,223] name="nth-child" name[207,216]
        value[0]: Dimension[217,220] name="n" value=3 integer name[219,220] value[217,219]
        value[1]: Number[220,222] value=2 integer value[220,222]
    prelude[42]: Comma[224,225] value=","
    prelude[43]: Whitespace[225,226] value="\n"
    prelude[44]: Colon[226,227] value=":"
    prelude[45]: Function[227,254] name="not" name[227,230]
      value[0]: Colon[231,232] value=":"
      value[1]: Function[232,253] name="nth-last-child" name[232,246]
        value[0]: Dimension[247,250] name="n" value=3 integer name[249,250] value[247,249]
        value[1]: Number[250,252] value=1 integer value[250,252]
    prelude[46]: Comma[254,255] value=","
    prelude[47]: Whitespace[255,256] value="\n"
    prelude[48]: Colon[256,257] value=":"
    prelude[49]: Function[257,279] name="not" name[257,260]
      value[0]: Colon[261,262] value=":"
      value[1]: Function[262,278] name="nth-of-type" name[262,273]
        value: Dimension[274,277] name="n" value=2 integer name[276,277] value[274,276]
    prelude[50]: Comma[279,280] value=","
    prelude[51]: Whitespace[280,281] value="\n"
    prelude[52]: Colon[281,282] value=":"
    prelude[53]: Function[282,310] name="not" name[282,285]
      value[0]: Colon[286,287] value=":"
      value[1]: Function[287,309] name="nth-last-of-type" name[287,303]
        value[0]: Delim[304,305] value="+"
        value[1]: Ident[305,306] value="n"
        value[2]: Number[306,308] value=3 integer value[306,308]
    prelude[54]: Comma[310,311] value=","
    prelude[55]: Whitespace[311,312] value="\n"
    prelude[56]: Colon[312,313] value=":"
    prelude[57]: Function[313,334] name="not" name[313,316]
      value[0]: Colon[317,318] value=":"
      value[1]: Function[318,333] name="nth-child" name[318,327]
        value[0]: Dimension[328,330] name="n" value=2 integer name[329,330] value[328,329]
        value[1]: Number[330,332] value=1 integer value[330,332]
    prelude[58]: Comma[334,335] value=","
    prelude[59]: Whitespace[335,336] value="\n"
    prelude[60]: Colon[336,337] value=":"
    prelude[61]: Function[337,358] name="not" name[337,340]
      value[0]: Colon[341,342] value=":"
      value[1]: Function[342,357] name="nth-child" name[342,351]
        value[0]: Ident[352,354] value="-n"
        value[1]: Number[354,356] value=2 integer value[354,356]
    prelude[62]: Whitespace[358,359] value=" "
  rules[1]: QualifiedRule[363,389] block[387,389]
    prelude[0]: Colon[363,364] value=":"
    prelude[1]: Function[364,374] name="has" name[364,367]
      value[0]: Delim[368,369] value="+"
      value[1]: Whitespace[369,370] value=" "
      value[2]: Ident[370,373] value="img"
    prelude[2]: Comma[374,375] value=","
    prelude[3]: Whitespace[375,376] value="\n"
    prelude[4]: Colon[376,377] value=":"
    prelude[5]: Function[377,386] name="has" name[377,380]
      value[0]: Delim[381,382] value="+"
      value[1]: Ident[382,385] value="img"
    prelude[6]: Whitespace[386,387] value=" "
```

## prints {"mode":"beautify"}: code

```
:nth-child(+2n),
:nth-child(+n),
:nth-child(+3n + 2),
:nth-last-child(+3n + 1),
:nth-of-type(+2n),
:nth-last-of-type(+n + 3),
:nth-child(2n + 1),
:nth-child(-n + 2),
:not(:nth-child(+2n)),
:not(:nth-child(+n)),
:not(:nth-child(+3n + 2)),
:not(:nth-last-child(+3n + 1)),
:not(:nth-of-type(+2n)),
:not(:nth-last-of-type(+n + 3)),
:not(:nth-child(2n + 1)),
:not(:nth-child(-n + 2)) {
}

:has(+ img),
:has(+ img) {
}

```

## prints {"mode":"copy"}: code

```
:nth-child(+2n),
:nth-child(+n),
:nth-child(+3n+2),
:nth-last-child(+3n+1),
:nth-of-type(+2n),
:nth-last-of-type(+n+3),
:nth-child(2n+1),
:nth-child(-n+2),
:not(:nth-child(+2n)),
:not(:nth-child(+n)),
:not(:nth-child(+3n+2)),
:not(:nth-last-child(+3n+1)),
:not(:nth-of-type(+2n)),
:not(:nth-last-of-type(+n+3)),
:not(:nth-child(2n+1)),
:not(:nth-child(-n+2)) {}

:has(+ img),
:has(+img) {}

```
