## tokenizes: tokens

```
delim[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,10] comment[10,24|12,22|10,12]/* whitespace[24,27] ident[27,31] colon[31,32] whitespace[32,33] dimension[33,37|33,34|34,37]integer delim[37,38] number[38,39]integer semicolon[39,40] whitespace[40,43] ident[43,56] colon[56,57] whitespace[57,58] dimension[58,62|58,59|59,62]integer delim[62,63] number[63,64]integer semicolon[64,65] whitespace[65,68] ident[68,72] colon[72,73] whitespace[73,74] function[74,78|74,77] ident[78,84] right-parenthesis[84,85] delim[85,86] number[86,87]integer semicolon[87,88] whitespace[88,91] ident[91,104] colon[104,105] whitespace[105,106] function[106,110|106,109] ident[110,116] right-parenthesis[116,117] delim[117,118] number[118,119]integer semicolon[119,120] whitespace[120,123] ident[123,127] colon[127,128] whitespace[128,129] function[129,134|129,133] function[134,138|134,137] ident[138,144] right-parenthesis[144,145] delim[145,146] number[146,147]integer right-parenthesis[147,148] delim[148,149] number[149,150]integer semicolon[150,151] whitespace[151,154] ident[154,158] colon[158,159] whitespace[159,160] function[160,164|160,163] dimension[164,167|164,165|165,167]integer comma[167,168] whitespace[168,169] dimension[169,172|169,170|170,172]integer right-parenthesis[172,173] delim[173,174] number[174,175]integer semicolon[175,176] whitespace[176,179] ident[179,183] colon[183,184] whitespace[184,185] function[185,189|185,188] dimension[189,192|189,190|190,192]integer comma[192,193] whitespace[193,194] dimension[194,197|194,195|195,197]integer right-parenthesis[197,198] delim[198,199] number[199,200]integer semicolon[200,201] whitespace[201,204] ident[204,208] colon[208,209] whitespace[209,210] function[210,216|210,215] dimension[216,219|216,217|217,219]integer comma[219,220] whitespace[220,221] dimension[221,224|221,222|222,224]integer comma[224,225] whitespace[225,226] dimension[226,229|226,227|227,229]integer right-parenthesis[229,230] delim[230,231] number[231,232]integer semicolon[232,233] whitespace[233,237] comment[237,255|239,253|237,239]/* whitespace[255,258] ident[258,262] colon[262,263] whitespace[263,264] dimension[264,268|264,265|265,268]integer whitespace[268,271] delim[271,272] whitespace[272,275] number[275,276]integer semicolon[276,277] whitespace[277,280] ident[280,286] colon[286,287] whitespace[287,288] dimension[288,292|288,289|289,292]integer whitespace[292,295] delim[295,296] whitespace[296,299] number[299,300]integer semicolon[300,301] whitespace[301,304] ident[304,308] colon[308,309] whitespace[309,310] function[310,319|310,318] dimension[319,322|319,320|320,322]integer right-parenthesis[322,323] whitespace[323,326] delim[326,327] whitespace[327,330] number[330,331]integer semicolon[331,332] whitespace[332,335] ident[335,341] colon[341,342] whitespace[342,343] function[343,352|343,351] dimension[352,355|352,353|353,355]integer right-parenthesis[355,356] whitespace[356,359] delim[359,360] whitespace[360,363] number[363,364]integer semicolon[364,365] whitespace[365,368] ident[368,372] colon[372,373] whitespace[373,374] function[374,379|374,378] function[379,383|379,382] ident[383,389] right-parenthesis[389,390] whitespace[390,393] delim[393,394] whitespace[394,397] number[397,398]integer right-parenthesis[398,399] whitespace[399,402] delim[402,403] whitespace[403,406] number[406,407]integer semicolon[407,408] whitespace[408,411] ident[411,415] colon[415,416] whitespace[416,417] function[417,421|417,420] dimension[421,424|421,422|422,424]integer comma[424,425] whitespace[425,426] dimension[426,429|426,427|427,429]integer right-parenthesis[429,430] whitespace[430,433] delim[433,434] whitespace[434,437] number[437,438]integer semicolon[438,439] whitespace[439,442] ident[442,446] colon[446,447] whitespace[447,448] function[448,452|448,451] dimension[452,455|452,453|453,455]integer comma[455,456] whitespace[456,457] dimension[457,460|457,458|458,460]integer right-parenthesis[460,461] whitespace[461,464] delim[464,465] whitespace[465,468] number[468,469]integer semicolon[469,470] whitespace[470,473] ident[473,477] colon[477,478] whitespace[478,479] function[479,485|479,484] dimension[485,488|485,486|486,488]integer comma[488,489] whitespace[489,490] dimension[490,493|490,491|491,493]integer comma[493,494] whitespace[494,495] dimension[495,498|495,496|496,498]integer right-parenthesis[498,499] whitespace[499,502] delim[502,503] whitespace[503,506] number[506,507]integer semicolon[507,508] whitespace[508,511] ident[511,515] colon[515,516] whitespace[516,517] function[517,526|517,525] dimension[526,529|526,527|527,529]integer right-parenthesis[529,530] whitespace[530,533] delim[533,534] whitespace[534,537] number[537,538]integer semicolon[538,539] whitespace[539,543] comment[543,561|545,559|543,545]/* whitespace[561,564] ident[564,568] colon[568,569] whitespace[569,570] dimension[570,574|570,571|571,574]integer whitespace[574,577] delim[577,578] number[578,579]integer semicolon[579,580] whitespace[580,583] ident[583,589] colon[589,590] whitespace[590,591] dimension[591,595|591,592|592,595]integer whitespace[595,598] delim[598,599] number[599,600]integer semicolon[600,601] whitespace[601,604] ident[604,608] colon[608,609] whitespace[609,610] function[610,619|610,618] dimension[619,622|619,620|620,622]integer right-parenthesis[622,623] whitespace[623,626] delim[626,627] number[627,628]integer semicolon[628,629] whitespace[629,630] comment[630,638|632,636|630,632]/* whitespace[638,641] ident[641,647] colon[647,648] whitespace[648,649] function[649,658|649,657] dimension[658,661|658,659|659,661]integer right-parenthesis[661,662] whitespace[662,665] delim[665,666] number[666,667]integer semicolon[667,668] whitespace[668,669] comment[669,677|671,675|669,671]/* whitespace[677,681] comment[681,698|683,696|681,683]/* whitespace[698,701] ident[701,705] colon[705,706] whitespace[706,707] dimension[707,711|707,708|708,711]integer delim[711,712] whitespace[712,715] number[715,716]integer semicolon[716,717] whitespace[717,718] comment[718,726|720,724|718,720]/* whitespace[726,729] ident[729,735] colon[735,736] whitespace[736,737] dimension[737,741|737,738|738,741]integer delim[741,742] whitespace[742,745] number[745,746]integer semicolon[746,747] whitespace[747,748] comment[748,756|750,754|748,750]/* whitespace[756,759] ident[759,763] colon[763,764] whitespace[764,765] function[765,774|765,773] dimension[774,777|774,775|775,777]integer right-parenthesis[777,778] delim[778,779] whitespace[779,782] number[782,783]integer semicolon[783,784] whitespace[784,785] comment[785,793|787,791|785,787]/* whitespace[793,796] ident[796,802] colon[802,803] whitespace[803,804] function[804,813|804,812] dimension[813,816|813,814|814,816]integer right-parenthesis[816,817] delim[817,818] whitespace[818,821] number[821,822]integer semicolon[822,823] whitespace[823,824] comment[824,832|826,830|824,826]/* whitespace[832,833] right-curly-bracket[833,834] whitespace[834,835] end=835
```

## parses: tree

```
Stylesheet[0,835]
  rules: QualifiedRule[0,834] block[6,834]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="font"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[27,39] name="font" name[27,31] value[33,39]
      value[0]: Dimension[33,37] name="rem" value=1 integer name[34,37] value[33,34]
      value[1]: Delim[37,38] value="/"
      value[2]: Number[38,39] value=1 integer value[38,39]
    declarations[1]: Declaration[43,64] name="--custom-font" name[43,56] value[58,64]
      value[0]: Dimension[58,62] name="rem" value=1 integer name[59,62] value[58,59]
      value[1]: Delim[62,63] value="/"
      value[2]: Number[63,64] value=1 integer value[63,64]
    declarations[2]: Declaration[68,87] name="font" name[68,72] value[74,87]
      value[0]: Function[74,85] name="var" name[74,77]
        value: Ident[78,84] value="--size"
      value[1]: Delim[85,86] value="/"
      value[2]: Number[86,87] value=2 integer value[86,87]
    declarations[3]: Declaration[91,119] name="--custom-font" name[91,104] value[106,119]
      value[0]: Function[106,117] name="var" name[106,109]
        value: Ident[110,116] value="--size"
      value[1]: Delim[117,118] value="/"
      value[2]: Number[118,119] value=2 integer value[118,119]
    declarations[4]: Declaration[123,150] name="font" name[123,127] value[129,150]
      value[0]: Function[129,148] name="calc" name[129,133]
        value[0]: Function[134,145] name="var" name[134,137]
          value: Ident[138,144] value="--size"
        value[1]: Delim[145,146] value="/"
        value[2]: Number[146,147] value=2 integer value[146,147]
      value[1]: Delim[148,149] value="/"
      value[2]: Number[149,150] value=2 integer value[149,150]
    declarations[5]: Declaration[154,175] name="font" name[154,158] value[160,175]
      value[0]: Function[160,173] name="min" name[160,163]
        value[0]: Dimension[164,167] name="px" value=1 integer name[165,167] value[164,165]
        value[1]: Comma[167,168] value=","
        value[2]: Whitespace[168,169] value=" "
        value[3]: Dimension[169,172] name="px" value=2 integer name[170,172] value[169,170]
      value[1]: Delim[173,174] value="/"
      value[2]: Number[174,175] value=2 integer value[174,175]
    declarations[6]: Declaration[179,200] name="font" name[179,183] value[185,200]
      value[0]: Function[185,198] name="max" name[185,188]
        value[0]: Dimension[189,192] name="px" value=1 integer name[190,192] value[189,190]
        value[1]: Comma[192,193] value=","
        value[2]: Whitespace[193,194] value=" "
        value[3]: Dimension[194,197] name="px" value=2 integer name[195,197] value[194,195]
      value[1]: Delim[198,199] value="/"
      value[2]: Number[199,200] value=2 integer value[199,200]
    declarations[7]: Declaration[204,232] name="font" name[204,208] value[210,232]
      value[0]: Function[210,230] name="clamp" name[210,215]
        value[0]: Dimension[216,219] name="px" value=1 integer name[217,219] value[216,217]
        value[1]: Comma[219,220] value=","
        value[2]: Whitespace[220,221] value=" "
        value[3]: Dimension[221,224] name="px" value=2 integer name[222,224] value[221,222]
        value[4]: Comma[224,225] value=","
        value[5]: Whitespace[225,226] value=" "
        value[6]: Dimension[226,229] name="px" value=3 integer name[227,229] value[226,227]
      value[1]: Delim[230,231] value="/"
      value[2]: Number[231,232] value=2 integer value[231,232]
    declarations[8]: Declaration[258,276] name="font" name[258,262] value[264,276]
      value[0]: Dimension[264,268] name="rem" value=1 integer name[265,268] value[264,265]
      value[1]: Whitespace[268,271] value="   "
      value[2]: Delim[271,272] value="/"
      value[3]: Whitespace[272,275] value="   "
      value[4]: Number[275,276] value=1 integer value[275,276]
    declarations[9]: Declaration[280,300] name="--font" name[280,286] value[288,300]
      value[0]: Dimension[288,292] name="rem" value=1 integer name[289,292] value[288,289]
      value[1]: Whitespace[292,295] value="   "
      value[2]: Delim[295,296] value="/"
      value[3]: Whitespace[296,299] value="   "
      value[4]: Number[299,300] value=1 integer value[299,300]
    declarations[10]: Declaration[304,331] name="font" name[304,308] value[310,331]
      value[0]: Function[310,323] name="--custom" name[310,318]
        value: Dimension[319,322] name="px" value=1 integer name[320,322] value[319,320]
      value[1]: Whitespace[323,326] value="   "
      value[2]: Delim[326,327] value="/"
      value[3]: Whitespace[327,330] value="   "
      value[4]: Number[330,331] value=2 integer value[330,331]
    declarations[11]: Declaration[335,364] name="--font" name[335,341] value[343,364]
      value[0]: Function[343,356] name="--custom" name[343,351]
        value: Dimension[352,355] name="px" value=1 integer name[353,355] value[352,353]
      value[1]: Whitespace[356,359] value="   "
      value[2]: Delim[359,360] value="/"
      value[3]: Whitespace[360,363] value="   "
      value[4]: Number[363,364] value=2 integer value[363,364]
    declarations[12]: Declaration[368,407] name="font" name[368,372] value[374,407]
      value[0]: Function[374,399] name="calc" name[374,378]
        value[0]: Function[379,390] name="var" name[379,382]
          value: Ident[383,389] value="--size"
        value[1]: Whitespace[390,393] value="   "
        value[2]: Delim[393,394] value="/"
        value[3]: Whitespace[394,397] value="   "
        value[4]: Number[397,398] value=2 integer value[397,398]
      value[1]: Whitespace[399,402] value="   "
      value[2]: Delim[402,403] value="/"
      value[3]: Whitespace[403,406] value="   "
      value[4]: Number[406,407] value=2 integer value[406,407]
    declarations[13]: Declaration[411,438] name="font" name[411,415] value[417,438]
      value[0]: Function[417,430] name="min" name[417,420]
        value[0]: Dimension[421,424] name="px" value=1 integer name[422,424] value[421,422]
        value[1]: Comma[424,425] value=","
        value[2]: Whitespace[425,426] value=" "
        value[3]: Dimension[426,429] name="px" value=2 integer name[427,429] value[426,427]
      value[1]: Whitespace[430,433] value="   "
      value[2]: Delim[433,434] value="/"
      value[3]: Whitespace[434,437] value="   "
      value[4]: Number[437,438] value=2 integer value[437,438]
    declarations[14]: Declaration[442,469] name="font" name[442,446] value[448,469]
      value[0]: Function[448,461] name="max" name[448,451]
        value[0]: Dimension[452,455] name="px" value=1 integer name[453,455] value[452,453]
        value[1]: Comma[455,456] value=","
        value[2]: Whitespace[456,457] value=" "
        value[3]: Dimension[457,460] name="px" value=2 integer name[458,460] value[457,458]
      value[1]: Whitespace[461,464] value="   "
      value[2]: Delim[464,465] value="/"
      value[3]: Whitespace[465,468] value="   "
      value[4]: Number[468,469] value=2 integer value[468,469]
    declarations[15]: Declaration[473,507] name="font" name[473,477] value[479,507]
      value[0]: Function[479,499] name="clamp" name[479,484]
        value[0]: Dimension[485,488] name="px" value=1 integer name[486,488] value[485,486]
        value[1]: Comma[488,489] value=","
        value[2]: Whitespace[489,490] value=" "
        value[3]: Dimension[490,493] name="px" value=2 integer name[491,493] value[490,491]
        value[4]: Comma[493,494] value=","
        value[5]: Whitespace[494,495] value=" "
        value[6]: Dimension[495,498] name="px" value=3 integer name[496,498] value[495,496]
      value[1]: Whitespace[499,502] value="   "
      value[2]: Delim[502,503] value="/"
      value[3]: Whitespace[503,506] value="   "
      value[4]: Number[506,507] value=2 integer value[506,507]
    declarations[16]: Declaration[511,538] name="font" name[511,515] value[517,538]
      value[0]: Function[517,530] name="--custom" name[517,525]
        value: Dimension[526,529] name="px" value=1 integer name[527,529] value[526,527]
      value[1]: Whitespace[530,533] value="   "
      value[2]: Delim[533,534] value="/"
      value[3]: Whitespace[534,537] value="   "
      value[4]: Number[537,538] value=2 integer value[537,538]
    declarations[17]: Declaration[564,579] name="font" name[564,568] value[570,579]
      value[0]: Dimension[570,574] name="rem" value=1 integer name[571,574] value[570,571]
      value[1]: Whitespace[574,577] value="   "
      value[2]: Delim[577,578] value="/"
      value[3]: Number[578,579] value=1 integer value[578,579]
    declarations[18]: Declaration[583,600] name="--font" name[583,589] value[591,600]
      value[0]: Dimension[591,595] name="rem" value=1 integer name[592,595] value[591,592]
      value[1]: Whitespace[595,598] value="   "
      value[2]: Delim[598,599] value="/"
      value[3]: Number[599,600] value=1 integer value[599,600]
    declarations[19]: Declaration[604,628] name="font" name[604,608] value[610,628]
      value[0]: Function[610,623] name="--custom" name[610,618]
        value: Dimension[619,622] name="px" value=1 integer name[620,622] value[619,620]
      value[1]: Whitespace[623,626] value="   "
      value[2]: Delim[626,627] value="/"
      value[3]: Number[627,628] value=2 integer value[627,628]
    declarations[20]: Declaration[641,667] name="--font" name[641,647] value[649,667]
      value[0]: Function[649,662] name="--custom" name[649,657]
        value: Dimension[658,661] name="px" value=1 integer name[659,661] value[658,659]
      value[1]: Whitespace[662,665] value="   "
      value[2]: Delim[665,666] value="/"
      value[3]: Number[666,667] value=2 integer value[666,667]
    declarations[21]: Declaration[701,716] name="font" name[701,705] value[707,716]
      value[0]: Dimension[707,711] name="rem" value=1 integer name[708,711] value[707,708]
      value[1]: Delim[711,712] value="/"
      value[2]: Whitespace[712,715] value="   "
      value[3]: Number[715,716] value=1 integer value[715,716]
    declarations[22]: Declaration[729,746] name="--font" name[729,735] value[737,746]
      value[0]: Dimension[737,741] name="rem" value=1 integer name[738,741] value[737,738]
      value[1]: Delim[741,742] value="/"
      value[2]: Whitespace[742,745] value="   "
      value[3]: Number[745,746] value=1 integer value[745,746]
    declarations[23]: Declaration[759,783] name="font" name[759,763] value[765,783]
      value[0]: Function[765,778] name="--custom" name[765,773]
        value: Dimension[774,777] name="px" value=1 integer name[775,777] value[774,775]
      value[1]: Delim[778,779] value="/"
      value[2]: Whitespace[779,782] value="   "
      value[3]: Number[782,783] value=2 integer value[782,783]
    declarations[24]: Declaration[796,822] name="--font" name[796,802] value[804,822]
      value[0]: Function[804,817] name="--custom" name[804,812]
        value: Dimension[813,816] name="px" value=1 integer name[814,816] value[813,814]
      value[1]: Delim[817,818] value="/"
      value[2]: Whitespace[818,821] value="   "
      value[3]: Number[821,822] value=2 integer value[821,822]
```

## prints {"mode":"beautify"}: code

```
.font {
  /* No space */
  font: 1rem/1;
  --custom-font: 1rem/1;
  font: var(--size)/2;
  --custom-font: var(--size)/2;
  font: calc(var(--size)/2)/2;
  font: min(1px, 2px)/2;
  font: max(1px, 2px)/2;
  font: clamp(1px, 2px, 3px)/2;

  /* Space around */
  font: 1rem / 1;
  --font: 1rem / 1;
  font: --custom(1px) / 2;
  --font: --custom(1px) / 2;
  font: calc(var(--size) / 2) / 2;
  font: min(1px, 2px) / 2;
  font: max(1px, 2px) / 2;
  font: clamp(1px, 2px, 3px) / 2;
  font: --custom(1px) / 2;

  /* Space before */
  font: 1rem /1;
  --font: 1rem /1;
  font: --custom(1px) / 2; /* Bug*/
  --font: --custom(1px) / 2; /* Bug*/

  /* Space after */
  font: 1rem/1; /* Bug*/
  --font: 1rem/1; /* Bug*/
  font: --custom(1px)/2; /* Bug*/
  --font: --custom(1px)/2; /* Bug*/
}

```

## prints {"mode":"minify"}: code

```
.font{--custom-font:var(--size)/2;--font:--custom(1px)/ 2;font:var(--size)/2;font:calc(var(--size)/2)/2;font:1px/2;font:2px/2;font:1rem/1;font:--custom(1px)/2}
```

## prints {"mode":"copy"}: code

```
.font {
  /* No space */
  font: 1rem/1;
  --custom-font: 1rem/1;
  font: var(--size)/2;
  --custom-font: var(--size)/2;
  font: calc(var(--size)/2)/2;
  font: min(1px, 2px)/2;
  font: max(1px, 2px)/2;
  font: clamp(1px, 2px, 3px)/2;

  /* Space around */
  font: 1rem   /   1;
  --font: 1rem   /   1;
  font: --custom(1px)   /   2;
  --font: --custom(1px)   /   2;
  font: calc(var(--size)   /   2)   /   2;
  font: min(1px, 2px)   /   2;
  font: max(1px, 2px)   /   2;
  font: clamp(1px, 2px, 3px)   /   2;
  font: --custom(1px)   /   2;

  /* Space before */
  font: 1rem   /1;
  --font: 1rem   /1;
  font: --custom(1px)   /2; /* Bug*/
  --font: --custom(1px)   /2; /* Bug*/

  /* Space after */
  font: 1rem/   1; /* Bug*/
  --font: 1rem/   1; /* Bug*/
  font: --custom(1px)/   2; /* Bug*/
  --font: --custom(1px)/   2; /* Bug*/
}

```
