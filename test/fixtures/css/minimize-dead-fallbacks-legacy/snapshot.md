## tokenizes: tokens

```
comment[0,231|2,229|0,2]/* whitespace[231,233] comment[233,310|235,308|233,235]/* whitespace[310,311] delim[311,312] ident[312,315] whitespace[315,316] left-curly-bracket[316,317] whitespace[317,318] ident[318,323] colon[323,324] whitespace[324,325] hash[325,332|326,332]# semicolon[332,333] whitespace[333,334] ident[334,339] colon[339,340] whitespace[340,341] function[341,345|341,344] percentage[345,348|345,347]integer whitespace[348,349] number[349,352]integer whitespace[352,353] number[353,357]integer right-parenthesis[357,358] whitespace[358,359] right-curly-bracket[359,360] whitespace[360,361] comment[361,384|363,382|361,363]/* whitespace[384,385] delim[385,386] ident[386,389] whitespace[389,390] left-curly-bracket[390,391] whitespace[391,392] ident[392,397] colon[397,398] whitespace[398,399] hash[399,406|400,406] semicolon[406,407] whitespace[407,408] ident[408,413] colon[413,414] whitespace[414,415] function[415,421|415,420] percentage[421,424|421,423]integer whitespace[424,425] number[425,427]number whitespace[427,428] number[428,431]integer right-parenthesis[431,432] whitespace[432,433] right-curly-bracket[433,434] whitespace[434,435] comment[435,456|437,454|435,437]/* whitespace[456,457] delim[457,458] ident[458,461] whitespace[461,462] left-curly-bracket[462,463] whitespace[463,464] ident[464,469] colon[469,470] whitespace[470,471] ident[471,474] semicolon[474,475] whitespace[475,476] ident[476,481] colon[481,482] whitespace[482,483] function[483,487|483,486] percentage[487,490|487,489]integer whitespace[490,491] number[491,494]integer whitespace[494,495] number[495,497]integer right-parenthesis[497,498] whitespace[498,499] right-curly-bracket[499,500] whitespace[500,501] comment[501,575|503,573|501,503]/* whitespace[575,576] delim[576,577] ident[577,580] whitespace[580,581] left-curly-bracket[581,582] whitespace[582,583] ident[583,588] colon[588,589] whitespace[589,590] ident[590,593] semicolon[593,594] whitespace[594,595] ident[595,600] colon[600,601] whitespace[601,602] function[602,608|602,607] percentage[608,611|608,610]integer whitespace[611,612] number[612,614]number whitespace[614,615] number[615,618]integer right-parenthesis[618,619] whitespace[619,620] delim[620,621] ident[621,630] whitespace[630,631] right-curly-bracket[631,632] whitespace[632,633] comment[633,703|635,701|633,635]/* whitespace[703,704] delim[704,705] ident[705,709] whitespace[709,710] left-curly-bracket[710,711] whitespace[711,712] ident[712,717] colon[717,718] whitespace[718,719] ident[719,722] semicolon[722,723] whitespace[723,724] ident[724,729] colon[729,730] whitespace[730,731] function[731,742|731,741] hash[742,746|743,746]# comma[746,747] whitespace[747,748] hash[748,752|749,752] right-parenthesis[752,753] whitespace[753,754] right-curly-bracket[754,755] whitespace[755,756] comment[756,898|758,896|756,758]/* whitespace[898,899] delim[899,900] ident[900,903] whitespace[903,904] left-curly-bracket[904,905] whitespace[905,906] ident[906,913] colon[913,914] whitespace[914,915] ident[915,920] semicolon[920,921] whitespace[921,922] ident[922,929] colon[929,930] whitespace[930,931] ident[931,935] whitespace[935,936] right-curly-bracket[936,937] whitespace[937,938] comment[938,1047|940,1045|938,940]/* whitespace[1047,1048] delim[1048,1049] ident[1049,1052] whitespace[1052,1053] left-curly-bracket[1053,1054] whitespace[1054,1055] ident[1055,1063] colon[1063,1064] whitespace[1064,1065] ident[1065,1071] semicolon[1071,1072] whitespace[1072,1073] ident[1073,1081] colon[1081,1082] whitespace[1082,1083] ident[1083,1087] whitespace[1087,1088] right-curly-bracket[1088,1089] whitespace[1089,1090] comment[1090,1104|1092,1102|1090,1092]/* whitespace[1104,1105] delim[1105,1106] ident[1106,1109] whitespace[1109,1110] left-curly-bracket[1110,1111] whitespace[1111,1112] ident[1112,1117] colon[1117,1118] whitespace[1118,1119] ident[1119,1123] semicolon[1123,1124] whitespace[1124,1125] ident[1125,1130] colon[1130,1131] whitespace[1131,1132] ident[1132,1143] whitespace[1143,1144] right-curly-bracket[1144,1145] whitespace[1145,1146] end=1146
```

## parses: tree

```
Stylesheet[231,1146]
  rules[0]: QualifiedRule[311,360] block[316,360]
    prelude[0]: Delim[311,312] value="."
    prelude[1]: Ident[312,315] value="t01"
    prelude[2]: Whitespace[315,316] value=" "
    declarations[0]: Declaration[318,332] name="color" name[318,323] value[325,332]
      value: Hash[325,332] value="c65d06" id name[326,332]
    declarations[1]: Declaration[334,359] name="color" name[334,339] value[341,358]
      value: Function[341,358] name="lab" name[341,344]
        value[0]: Percentage[345,348] value=50 integer value[345,347]
        value[1]: Whitespace[348,349] value=" "
        value[2]: Number[349,352] value=100 integer value[349,352]
        value[3]: Whitespace[352,353] value=" "
        value[4]: Number[353,357] value=-100 integer value[353,357]
  rules[1]: QualifiedRule[385,434] block[390,434]
    prelude[0]: Delim[385,386] value="."
    prelude[1]: Ident[386,389] value="t02"
    prelude[2]: Whitespace[389,390] value=" "
    declarations[0]: Declaration[392,406] name="color" name[392,397] value[399,406]
      value: Hash[399,406] value="7d2181" name[400,406]
    declarations[1]: Declaration[408,433] name="color" name[408,413] value[415,432]
      value: Function[415,432] name="oklch" name[415,420]
        value[0]: Percentage[421,424] value=90 integer value[421,423]
        value[1]: Whitespace[424,425] value=" "
        value[2]: Number[425,427] value=0.3 value[425,427]
        value[3]: Whitespace[427,428] value=" "
        value[4]: Number[428,431] value=140 integer value[428,431]
  rules[2]: QualifiedRule[457,500] block[462,500]
    prelude[0]: Delim[457,458] value="."
    prelude[1]: Ident[458,461] value="t03"
    prelude[2]: Whitespace[461,462] value=" "
    declarations[0]: Declaration[464,474] name="color" name[464,469] value[471,474]
      value: Ident[471,474] value="red"
    declarations[1]: Declaration[476,499] name="color" name[476,481] value[483,498]
      value: Function[483,498] name="lch" name[483,486]
        value[0]: Percentage[487,490] value=50 integer value[487,489]
        value[1]: Whitespace[490,491] value=" "
        value[2]: Number[491,494] value=130 integer value[491,494]
        value[3]: Whitespace[494,495] value=" "
        value[4]: Number[495,497] value=20 integer value[495,497]
  rules[3]: QualifiedRule[576,632] block[581,632]
    prelude[0]: Delim[576,577] value="."
    prelude[1]: Ident[577,580] value="t04"
    prelude[2]: Whitespace[580,581] value=" "
    declarations[0]: Declaration[583,593] name="color" name[583,588] value[590,593]
      value: Ident[590,593] value="red"
    declarations[1]: Declaration[595,631] name="color" important name[595,600] value[602,619]
      value: Function[602,619] name="oklch" name[602,607]
        value[0]: Percentage[608,611] value=90 integer value[608,610]
        value[1]: Whitespace[611,612] value=" "
        value[2]: Number[612,614] value=0.3 value[612,614]
        value[3]: Whitespace[614,615] value=" "
        value[4]: Number[615,618] value=140 integer value[615,618]
  rules[4]: QualifiedRule[704,755] block[710,755]
    prelude[0]: Delim[704,705] value="."
    prelude[1]: Ident[705,709] value="t04a"
    prelude[2]: Whitespace[709,710] value=" "
    declarations[0]: Declaration[712,722] name="color" name[712,717] value[719,722]
      value: Ident[719,722] value="red"
    declarations[1]: Declaration[724,754] name="color" name[724,729] value[731,753]
      value: Function[731,753] name="light-dark" name[731,741]
        value[0]: Hash[742,746] value="fff" id name[743,746]
        value[1]: Comma[746,747] value=","
        value[2]: Whitespace[747,748] value=" "
        value[3]: Hash[748,752] value="000" name[749,752]
  rules[5]: QualifiedRule[899,937] block[904,937]
    prelude[0]: Delim[899,900] value="."
    prelude[1]: Ident[900,903] value="t05"
    prelude[2]: Whitespace[903,904] value=" "
    declarations[0]: Declaration[906,920] name="display" name[906,913] value[915,920]
      value: Ident[915,920] value="block"
    declarations[1]: Declaration[922,936] name="display" name[922,929] value[931,935]
      value: Ident[931,935] value="flex"
  rules[6]: QualifiedRule[1048,1089] block[1053,1089]
    prelude[0]: Delim[1048,1049] value="."
    prelude[1]: Ident[1049,1052] value="t06"
    prelude[2]: Whitespace[1052,1053] value=" "
    declarations[0]: Declaration[1055,1071] name="overflow" name[1055,1063] value[1065,1071]
      value: Ident[1065,1071] value="hidden"
    declarations[1]: Declaration[1073,1088] name="overflow" name[1073,1081] value[1083,1087]
      value: Ident[1083,1087] value="clip"
  rules[7]: QualifiedRule[1105,1145] block[1110,1145]
    prelude[0]: Delim[1105,1106] value="."
    prelude[1]: Ident[1106,1109] value="t07"
    prelude[2]: Whitespace[1109,1110] value=" "
    declarations[0]: Declaration[1112,1123] name="width" name[1112,1117] value[1119,1123]
      value: Ident[1119,1123] value="auto"
    declarations[1]: Declaration[1125,1144] name="width" name[1125,1130] value[1132,1143]
      value: Ident[1132,1143] value="fit-content"
```

## prints {"mode":"beautify"}: code

```
/* The `minimize-dead-fallbacks` corpus under a selection that needs the
   fallbacks: the same declarations, none of them dropped. A pair that survives
   the gate here would be one dropped for engines that read only the first. */

/*! kept: chrome 60 reads no `lab()`, so the hex is the only color it gets */
.t01 {
  color: #c65d06;
  color: lab(50% 100 -100);
}
/*! ...nor `oklch()` */
.t02 {
  color: #7d2181;
  color: oklch(90% 0.3 140);
}
/*! ...nor `lch()` */
.t03 {
  color: red;
  color: lch(50% 130 20);
}
/*! ...and an `!important` later one it cannot read is still unreadable */
.t04 {
  color: red;
  color: oklch(90% 0.3 140) !important;
}
/*! ...nor `light-dark()`, whose arguments this can name either way */
.t04a {
  color: red;
  color: light-dark(#fff, #000);
}
/*! a keyword every selected engine does read is dropped here as well, the
   question being the target rather than the age of the spelling */
.t05 {
  display: block;
  display: flex;
}
/*! ...where one of them does not, the fallback stands (and the spelling it
   reads is written beside it) */
.t06 {
  overflow: hidden;
  overflow: clip;
}
/*! ...same */
.t07 {
  width: auto;
  width: fit-content;
}

```

## prints {"mode":"minify"}: code

```
/*! kept: chrome 60 reads no `lab()`, so the hex is the only color it gets */.t01{color:#c65d06;color:lab(50% 100 -100)}/*! ...nor `oklch()` */.t02{color:#7d2181;color:oklch(90% .3 140)}/*! ...nor `lch()` */.t03{color:red;color:lch(50% 130 20)}/*! ...and an `!important` later one it cannot read is still unreadable */.t04{color:red;color:oklch(90% .3 140)!important}/*! ...nor `light-dark()`, whose arguments this can name either way */.t04a{color:red;color:light-dark(#fff,#000)}/*! a keyword every selected engine does read is dropped here as well, the
   question being the target rather than the age of the spelling */.t05{display:block;display:flex}/*! ...where one of them does not, the fallback stands (and the spelling it
   reads is written beside it) */.t06{overflow:hidden;overflow:clip}/*! ...same */.t07{width:auto;width:fit-content}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60","firefox 60","safari 11"]}}: code

```
/*! kept: chrome 60 reads no `lab()`, so the hex is the only color it gets */.t01{color:#c65d06;color:lab(50% 100 -100)}/*! ...nor `oklch()` */.t02{color:#7d2181;color:oklch(90% .3 140)}/*! ...nor `lch()` */.t03{color:red;color:lch(50% 130 20)}/*! ...and an `!important` later one it cannot read is still unreadable */.t04{color:red;color:oklch(90% .3 140)!important}/*! ...nor `light-dark()`, whose arguments this can name either way */.t04a{color:red;color:light-dark(#fff,#000)}/*! a keyword every selected engine does read is dropped here as well, the
   question being the target rather than the age of the spelling */.t05{display:flex}/*! ...where one of them does not, the fallback stands (and the spelling it
   reads is written beside it) */.t06{overflow:hidden;overflow:-moz-hidden-unscrollable;overflow:clip}/*! ...same */.t07{width:auto;width:-moz-fit-content;width:fit-content}
```

## prints {"mode":"copy"}: code

```
/* The `minimize-dead-fallbacks` corpus under a selection that needs the
   fallbacks: the same declarations, none of them dropped. A pair that survives
   the gate here would be one dropped for engines that read only the first. */

/*! kept: chrome 60 reads no `lab()`, so the hex is the only color it gets */
.t01 { color: #c65d06; color: lab(50% 100 -100) }
/*! ...nor `oklch()` */
.t02 { color: #7d2181; color: oklch(90% .3 140) }
/*! ...nor `lch()` */
.t03 { color: red; color: lch(50% 130 20) }
/*! ...and an `!important` later one it cannot read is still unreadable */
.t04 { color: red; color: oklch(90% .3 140) !important }
/*! ...nor `light-dark()`, whose arguments this can name either way */
.t04a { color: red; color: light-dark(#fff, #000) }
/*! a keyword every selected engine does read is dropped here as well, the
   question being the target rather than the age of the spelling */
.t05 { display: block; display: flex }
/*! ...where one of them does not, the fallback stands (and the spelling it
   reads is written beside it) */
.t06 { overflow: hidden; overflow: clip }
/*! ...same */
.t07 { width: auto; width: fit-content }

```
