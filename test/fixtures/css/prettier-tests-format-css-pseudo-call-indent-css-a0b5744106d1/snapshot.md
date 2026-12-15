## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] ident[7,12] colon[12,13] function[13,17|13,16] left-square-bracket[17,18] ident[18,22] delim[22,23] string[23,31|24,30] right-square-bracket[31,32] comma[32,33] whitespace[33,34] left-square-bracket[34,35] ident[35,39] delim[39,40] string[40,47|41,46] right-square-bracket[47,48] comma[48,49] whitespace[49,50] left-square-bracket[50,51] ident[51,55] delim[55,56] string[56,64|57,63] right-square-bracket[64,65] right-parenthesis[65,66] comma[66,67] whitespace[67,68] ident[68,76] comma[76,77] whitespace[77,78] ident[78,84] right-parenthesis[84,85] whitespace[85,86] left-curly-bracket[86,87] whitespace[87,92] comment[92,106|94,104|92,94]/* whitespace[106,107] right-curly-bracket[107,108] whitespace[108,110] delim[110,111] ident[111,132] whitespace[132,133] colon[133,134] function[134,140|134,139] ident[140,145] colon[145,146] function[146,150|146,149] left-square-bracket[150,151] ident[151,155] delim[155,156] string[156,164|157,163] right-square-bracket[164,165] comma[165,166] whitespace[166,167] left-square-bracket[167,168] ident[168,172] delim[172,173] string[173,180|174,179] right-square-bracket[180,181] comma[181,182] whitespace[182,183] left-square-bracket[183,184] ident[184,188] delim[188,189] string[189,197|190,196] right-square-bracket[197,198] right-parenthesis[198,199] comma[199,200] whitespace[200,201] ident[201,209] comma[209,210] whitespace[210,211] ident[211,217] right-parenthesis[217,218] whitespace[218,219] left-curly-bracket[219,220] whitespace[220,225] comment[225,239|227,237|225,227]/* whitespace[239,240] right-curly-bracket[240,241] whitespace[241,243] colon[243,244] function[244,247|244,246] ident[247,252] colon[252,253] function[253,257|253,256] left-square-bracket[257,258] ident[258,262] delim[262,263] string[263,271|264,270] right-square-bracket[271,272] comma[272,273] whitespace[273,274] left-square-bracket[274,275] ident[275,279] delim[279,280] string[280,287|281,286] right-square-bracket[287,288] comma[288,289] whitespace[289,290] left-square-bracket[290,291] ident[291,295] delim[295,296] string[296,304|297,303] right-square-bracket[304,305] right-parenthesis[305,306] comma[306,307] whitespace[307,308] ident[308,316] comma[316,317] whitespace[317,318] ident[318,324] right-parenthesis[324,325] whitespace[325,326] left-curly-bracket[326,327] whitespace[327,332] comment[332,346|334,344|332,334]/* whitespace[346,347] right-curly-bracket[347,348] whitespace[348,350] delim[350,351] ident[351,372] whitespace[372,373] colon[373,374] function[374,377|374,376] ident[377,382] colon[382,383] function[383,387|383,386] left-square-bracket[387,388] ident[388,392] delim[392,393] string[393,401|394,400] right-square-bracket[401,402] comma[402,403] whitespace[403,404] left-square-bracket[404,405] ident[405,409] delim[409,410] string[410,417|411,416] right-square-bracket[417,418] comma[418,419] whitespace[419,420] left-square-bracket[420,421] ident[421,425] delim[425,426] string[426,434|427,433] right-square-bracket[434,435] right-parenthesis[435,436] comma[436,437] whitespace[437,438] ident[438,446] comma[446,447] whitespace[447,448] ident[448,454] right-parenthesis[454,455] whitespace[455,456] left-curly-bracket[456,457] whitespace[457,462] comment[462,476|464,474|462,464]/* whitespace[476,477] right-curly-bracket[477,478] whitespace[478,480] colon[480,481] function[481,485|481,484] ident[485,490] colon[490,491] function[491,495|491,494] left-square-bracket[495,496] ident[496,500] delim[500,501] string[501,509|502,508] right-square-bracket[509,510] comma[510,511] whitespace[511,512] left-square-bracket[512,513] ident[513,517] delim[517,518] string[518,525|519,524] right-square-bracket[525,526] comma[526,527] whitespace[527,528] left-square-bracket[528,529] ident[529,533] delim[533,534] string[534,542|535,541] right-square-bracket[542,543] right-parenthesis[543,544] comma[544,545] whitespace[545,546] ident[546,554] comma[554,555] whitespace[555,556] ident[556,562] right-parenthesis[562,563] whitespace[563,564] left-curly-bracket[564,565] whitespace[565,570] comment[570,584|572,582|570,572]/* whitespace[584,585] right-curly-bracket[585,586] whitespace[586,588] delim[588,589] ident[589,610] whitespace[610,611] colon[611,612] function[612,616|612,615] ident[616,621] colon[621,622] function[622,626|622,625] left-square-bracket[626,627] ident[627,631] delim[631,632] string[632,640|633,639] right-square-bracket[640,641] comma[641,642] whitespace[642,643] left-square-bracket[643,644] ident[644,648] delim[648,649] string[649,656|650,655] right-square-bracket[656,657] comma[657,658] whitespace[658,659] left-square-bracket[659,660] ident[660,664] delim[664,665] string[665,673|666,672] right-square-bracket[673,674] right-parenthesis[674,675] comma[675,676] whitespace[676,677] ident[677,685] comma[685,686] whitespace[686,687] ident[687,693] right-parenthesis[693,694] whitespace[694,695] left-curly-bracket[695,696] whitespace[696,701] comment[701,715|703,713|701,703]/* whitespace[715,716] right-curly-bracket[716,717] whitespace[717,718] end=718
```

## parses: tree

```
Stylesheet[0,718]
  rules[0]: QualifiedRule[0,108] block[86,108]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,85] name="where" name[1,6]
      value[0]: Ident[7,12] value="input"
      value[1]: Colon[12,13] value=":"
      value[2]: Function[13,66] name="not" name[13,16]
        value[0]: SimpleBlock[17,32] value="["
          value[0]: Ident[18,22] value="type"
          value[1]: Delim[22,23] value="="
          value[2]: String[23,31] value="button" value[24,30]
        value[1]: Comma[32,33] value=","
        value[2]: Whitespace[33,34] value=" "
        value[3]: SimpleBlock[34,48] value="["
          value[0]: Ident[35,39] value="type"
          value[1]: Delim[39,40] value="="
          value[2]: String[40,47] value="reset" value[41,46]
        value[4]: Comma[48,49] value=","
        value[5]: Whitespace[49,50] value=" "
        value[6]: SimpleBlock[50,65] value="["
          value[0]: Ident[51,55] value="type"
          value[1]: Delim[55,56] value="="
          value[2]: String[56,64] value="submit" value[57,63]
      value[3]: Comma[66,67] value=","
      value[4]: Whitespace[67,68] value=" "
      value[5]: Ident[68,76] value="textarea"
      value[6]: Comma[76,77] value=","
      value[7]: Whitespace[77,78] value=" "
      value[8]: Ident[78,84] value="select"
    prelude[2]: Whitespace[85,86] value=" "
  rules[1]: QualifiedRule[110,241] block[219,241]
    prelude[0]: Delim[110,111] value="."
    prelude[1]: Ident[111,132] value="foooooooooooooooooooo"
    prelude[2]: Whitespace[132,133] value=" "
    prelude[3]: Colon[133,134] value=":"
    prelude[4]: Function[134,218] name="where" name[134,139]
      value[0]: Ident[140,145] value="input"
      value[1]: Colon[145,146] value=":"
      value[2]: Function[146,199] name="not" name[146,149]
        value[0]: SimpleBlock[150,165] value="["
          value[0]: Ident[151,155] value="type"
          value[1]: Delim[155,156] value="="
          value[2]: String[156,164] value="button" value[157,163]
        value[1]: Comma[165,166] value=","
        value[2]: Whitespace[166,167] value=" "
        value[3]: SimpleBlock[167,181] value="["
          value[0]: Ident[168,172] value="type"
          value[1]: Delim[172,173] value="="
          value[2]: String[173,180] value="reset" value[174,179]
        value[4]: Comma[181,182] value=","
        value[5]: Whitespace[182,183] value=" "
        value[6]: SimpleBlock[183,198] value="["
          value[0]: Ident[184,188] value="type"
          value[1]: Delim[188,189] value="="
          value[2]: String[189,197] value="submit" value[190,196]
      value[3]: Comma[199,200] value=","
      value[4]: Whitespace[200,201] value=" "
      value[5]: Ident[201,209] value="textarea"
      value[6]: Comma[209,210] value=","
      value[7]: Whitespace[210,211] value=" "
      value[8]: Ident[211,217] value="select"
    prelude[5]: Whitespace[218,219] value=" "
  rules[2]: QualifiedRule[243,348] block[326,348]
    prelude[0]: Colon[243,244] value=":"
    prelude[1]: Function[244,325] name="is" name[244,246]
      value[0]: Ident[247,252] value="input"
      value[1]: Colon[252,253] value=":"
      value[2]: Function[253,306] name="not" name[253,256]
        value[0]: SimpleBlock[257,272] value="["
          value[0]: Ident[258,262] value="type"
          value[1]: Delim[262,263] value="="
          value[2]: String[263,271] value="button" value[264,270]
        value[1]: Comma[272,273] value=","
        value[2]: Whitespace[273,274] value=" "
        value[3]: SimpleBlock[274,288] value="["
          value[0]: Ident[275,279] value="type"
          value[1]: Delim[279,280] value="="
          value[2]: String[280,287] value="reset" value[281,286]
        value[4]: Comma[288,289] value=","
        value[5]: Whitespace[289,290] value=" "
        value[6]: SimpleBlock[290,305] value="["
          value[0]: Ident[291,295] value="type"
          value[1]: Delim[295,296] value="="
          value[2]: String[296,304] value="submit" value[297,303]
      value[3]: Comma[306,307] value=","
      value[4]: Whitespace[307,308] value=" "
      value[5]: Ident[308,316] value="textarea"
      value[6]: Comma[316,317] value=","
      value[7]: Whitespace[317,318] value=" "
      value[8]: Ident[318,324] value="select"
    prelude[2]: Whitespace[325,326] value=" "
  rules[3]: QualifiedRule[350,478] block[456,478]
    prelude[0]: Delim[350,351] value="."
    prelude[1]: Ident[351,372] value="foooooooooooooooooooo"
    prelude[2]: Whitespace[372,373] value=" "
    prelude[3]: Colon[373,374] value=":"
    prelude[4]: Function[374,455] name="is" name[374,376]
      value[0]: Ident[377,382] value="input"
      value[1]: Colon[382,383] value=":"
      value[2]: Function[383,436] name="not" name[383,386]
        value[0]: SimpleBlock[387,402] value="["
          value[0]: Ident[388,392] value="type"
          value[1]: Delim[392,393] value="="
          value[2]: String[393,401] value="button" value[394,400]
        value[1]: Comma[402,403] value=","
        value[2]: Whitespace[403,404] value=" "
        value[3]: SimpleBlock[404,418] value="["
          value[0]: Ident[405,409] value="type"
          value[1]: Delim[409,410] value="="
          value[2]: String[410,417] value="reset" value[411,416]
        value[4]: Comma[418,419] value=","
        value[5]: Whitespace[419,420] value=" "
        value[6]: SimpleBlock[420,435] value="["
          value[0]: Ident[421,425] value="type"
          value[1]: Delim[425,426] value="="
          value[2]: String[426,434] value="submit" value[427,433]
      value[3]: Comma[436,437] value=","
      value[4]: Whitespace[437,438] value=" "
      value[5]: Ident[438,446] value="textarea"
      value[6]: Comma[446,447] value=","
      value[7]: Whitespace[447,448] value=" "
      value[8]: Ident[448,454] value="select"
    prelude[5]: Whitespace[455,456] value=" "
  rules[4]: QualifiedRule[480,586] block[564,586]
    prelude[0]: Colon[480,481] value=":"
    prelude[1]: Function[481,563] name="not" name[481,484]
      value[0]: Ident[485,490] value="input"
      value[1]: Colon[490,491] value=":"
      value[2]: Function[491,544] name="not" name[491,494]
        value[0]: SimpleBlock[495,510] value="["
          value[0]: Ident[496,500] value="type"
          value[1]: Delim[500,501] value="="
          value[2]: String[501,509] value="button" value[502,508]
        value[1]: Comma[510,511] value=","
        value[2]: Whitespace[511,512] value=" "
        value[3]: SimpleBlock[512,526] value="["
          value[0]: Ident[513,517] value="type"
          value[1]: Delim[517,518] value="="
          value[2]: String[518,525] value="reset" value[519,524]
        value[4]: Comma[526,527] value=","
        value[5]: Whitespace[527,528] value=" "
        value[6]: SimpleBlock[528,543] value="["
          value[0]: Ident[529,533] value="type"
          value[1]: Delim[533,534] value="="
          value[2]: String[534,542] value="submit" value[535,541]
      value[3]: Comma[544,545] value=","
      value[4]: Whitespace[545,546] value=" "
      value[5]: Ident[546,554] value="textarea"
      value[6]: Comma[554,555] value=","
      value[7]: Whitespace[555,556] value=" "
      value[8]: Ident[556,562] value="select"
    prelude[2]: Whitespace[563,564] value=" "
  rules[5]: QualifiedRule[588,717] block[695,717]
    prelude[0]: Delim[588,589] value="."
    prelude[1]: Ident[589,610] value="foooooooooooooooooooo"
    prelude[2]: Whitespace[610,611] value=" "
    prelude[3]: Colon[611,612] value=":"
    prelude[4]: Function[612,694] name="not" name[612,615]
      value[0]: Ident[616,621] value="input"
      value[1]: Colon[621,622] value=":"
      value[2]: Function[622,675] name="not" name[622,625]
        value[0]: SimpleBlock[626,641] value="["
          value[0]: Ident[627,631] value="type"
          value[1]: Delim[631,632] value="="
          value[2]: String[632,640] value="button" value[633,639]
        value[1]: Comma[641,642] value=","
        value[2]: Whitespace[642,643] value=" "
        value[3]: SimpleBlock[643,657] value="["
          value[0]: Ident[644,648] value="type"
          value[1]: Delim[648,649] value="="
          value[2]: String[649,656] value="reset" value[650,655]
        value[4]: Comma[657,658] value=","
        value[5]: Whitespace[658,659] value=" "
        value[6]: SimpleBlock[659,674] value="["
          value[0]: Ident[660,664] value="type"
          value[1]: Delim[664,665] value="="
          value[2]: String[665,673] value="submit" value[666,672]
      value[3]: Comma[675,676] value=","
      value[4]: Whitespace[676,677] value=" "
      value[5]: Ident[677,685] value="textarea"
      value[6]: Comma[685,686] value=","
      value[7]: Whitespace[686,687] value=" "
      value[8]: Ident[687,693] value="select"
    prelude[5]: Whitespace[694,695] value=" "
```

## prints {"mode":"beautify"}: code

```
:where(
  input:not([type="button"], [type="reset"], [type="submit"]),
  textarea,
  select
) {
  /* CSS here */
}

.foooooooooooooooooooo
  :where(
    input:not([type="button"], [type="reset"], [type="submit"]),
    textarea,
    select
  ) {
  /* CSS here */
}

:is(
  input:not([type="button"], [type="reset"], [type="submit"]),
  textarea,
  select
) {
  /* CSS here */
}

.foooooooooooooooooooo
  :is(
    input:not([type="button"], [type="reset"], [type="submit"]),
    textarea,
    select
  ) {
  /* CSS here */
}

:not(
  input:not([type="button"], [type="reset"], [type="submit"]),
  textarea,
  select
) {
  /* CSS here */
}

.foooooooooooooooooooo
  :not(
    input:not([type="button"], [type="reset"], [type="submit"]),
    textarea,
    select
  ) {
  /* CSS here */
}

```

## prints {"mode":"copy"}: code

```
:where(input:not([type="button"], [type="reset"], [type="submit"]), textarea, select) {
    /* CSS here */
}

.foooooooooooooooooooo :where(input:not([type="button"], [type="reset"], [type="submit"]), textarea, select) {
    /* CSS here */
}

:is(input:not([type="button"], [type="reset"], [type="submit"]), textarea, select) {
    /* CSS here */
}

.foooooooooooooooooooo :is(input:not([type="button"], [type="reset"], [type="submit"]), textarea, select) {
    /* CSS here */
}

:not(input:not([type="button"], [type="reset"], [type="submit"]), textarea, select) {
    /* CSS here */
}

.foooooooooooooooooooo :not(input:not([type="button"], [type="reset"], [type="submit"]), textarea, select) {
    /* CSS here */
}

```
