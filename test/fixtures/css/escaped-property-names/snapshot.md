## tokenizes: tokens

```
comment[0,290|2,288|0,2]/* whitespace[290,292] comment[292,338|294,336|292,294]/* whitespace[338,339] delim[339,340] ident[340,343] whitespace[343,344] left-curly-bracket[344,345] whitespace[345,346] ident[346,357] colon[357,358] whitespace[358,359] ident[359,363] whitespace[363,364] right-curly-bracket[364,365] whitespace[365,366] comment[366,414|368,412|366,368]/* whitespace[414,415] delim[415,416] ident[416,419] whitespace[419,420] left-curly-bracket[420,421] whitespace[421,422] ident[422,436] colon[436,437] whitespace[437,438] ident[438,442] whitespace[442,443] right-curly-bracket[443,444] whitespace[444,445] comment[445,509|447,507|445,447]/* whitespace[509,510] delim[510,511] ident[511,514] whitespace[514,515] left-curly-bracket[515,516] whitespace[516,517] ident[517,523] colon[523,524] whitespace[524,525] dimension[525,528|525,526|526,528]integer whitespace[528,529] dimension[529,532|529,530|530,532]integer whitespace[532,533] dimension[533,536|533,534|534,536]integer whitespace[536,537] dimension[537,540|537,538|538,540]integer whitespace[540,541] right-curly-bracket[541,542] whitespace[542,543] comment[543,592|545,590|543,545]/* whitespace[592,593] delim[593,594] ident[594,597] whitespace[597,598] left-curly-bracket[598,599] whitespace[599,600] ident[600,609] colon[609,610] whitespace[610,611] dimension[611,614|611,612|612,614]integer whitespace[614,615] dimension[615,618|615,616|616,618]integer whitespace[618,619] dimension[619,622|619,620|620,622]integer whitespace[622,623] dimension[623,626|623,624|624,626]integer whitespace[626,627] right-curly-bracket[627,628] whitespace[628,629] comment[629,681|631,679|629,631]/* whitespace[681,682] delim[682,683] ident[683,686] whitespace[686,687] left-curly-bracket[687,688] whitespace[688,689] ident[689,695] colon[695,696] whitespace[696,697] dimension[697,700|697,698|698,700]integer whitespace[700,701] dimension[701,704|701,702|702,704]integer whitespace[704,705] dimension[705,708|705,706|706,708]integer whitespace[708,709] dimension[709,712|709,710|710,712]integer whitespace[712,713] right-curly-bracket[713,714] whitespace[714,715] comment[715,774|717,772|715,717]/* whitespace[774,775] delim[775,776] ident[776,779] whitespace[779,780] left-curly-bracket[780,781] whitespace[781,782] ident[782,791] colon[791,792] whitespace[792,793] dimension[793,796|793,794|794,796]integer whitespace[796,797] dimension[797,800|797,798|798,800]integer whitespace[800,801] dimension[801,804|801,802|802,804]integer whitespace[804,805] dimension[805,808|805,806|806,808]integer whitespace[808,809] right-curly-bracket[809,810] whitespace[810,811] comment[811,876|813,874|811,813]/* whitespace[876,877] delim[877,878] ident[878,881] whitespace[881,882] left-curly-bracket[882,883] whitespace[883,884] ident[884,900] colon[900,901] whitespace[901,902] number[902,903]integer whitespace[903,904] right-curly-bracket[904,905] whitespace[905,906] comment[906,955|908,953|906,908]/* whitespace[955,956] delim[956,957] ident[957,960] whitespace[960,961] left-curly-bracket[961,962] whitespace[962,963] ident[963,982] colon[982,983] whitespace[983,984] number[984,985]integer whitespace[985,986] right-curly-bracket[986,987] whitespace[987,988] comment[988,1075|990,1073|988,990]/* whitespace[1075,1076] delim[1076,1077] ident[1077,1080] whitespace[1080,1081] left-curly-bracket[1081,1082] whitespace[1082,1083] ident[1083,1090] colon[1090,1091] whitespace[1091,1092] number[1092,1095]number whitespace[1095,1096] right-curly-bracket[1096,1097] whitespace[1097,1098] comment[1098,1174|1100,1172|1098,1100]/* whitespace[1174,1175] delim[1175,1176] ident[1176,1179] whitespace[1179,1180] left-curly-bracket[1180,1181] whitespace[1181,1182] ident[1182,1192] colon[1192,1193] whitespace[1193,1194] number[1194,1197]number whitespace[1197,1198] right-curly-bracket[1198,1199] whitespace[1199,1200] comment[1200,1262|1202,1260|1200,1202]/* whitespace[1262,1263] delim[1263,1264] ident[1264,1267] whitespace[1267,1268] left-curly-bracket[1268,1269] whitespace[1269,1270] ident[1270,1281] colon[1281,1282] whitespace[1282,1283] ident[1283,1284] whitespace[1284,1285] ident[1285,1286] whitespace[1286,1287] right-curly-bracket[1287,1288] whitespace[1288,1289] comment[1289,1340|1291,1338|1289,1291]/* whitespace[1340,1341] delim[1341,1342] ident[1342,1345] whitespace[1345,1346] left-curly-bracket[1346,1347] whitespace[1347,1348] ident[1348,1362] colon[1362,1363] whitespace[1363,1364] ident[1364,1365] whitespace[1365,1366] ident[1366,1367] whitespace[1367,1368] right-curly-bracket[1368,1369] whitespace[1369,1370] end=1370
```

## parses: tree

```
Stylesheet[290,1370]
  rules[0]: QualifiedRule[339,365] block[344,365]
    prelude[0]: Delim[339,340] value="."
    prelude[1]: Ident[340,343] value="t01"
    prelude[2]: Whitespace[343,344] value=" "
    declarations: Declaration[346,364] name="font-weight" name[346,357] value[359,363]
      value: Ident[359,363] value="bold"
  rules[1]: QualifiedRule[415,444] block[420,444]
    prelude[0]: Delim[415,416] value="."
    prelude[1]: Ident[416,419] value="t02"
    prelude[2]: Whitespace[419,420] value=" "
    declarations: Declaration[422,443] name="font-weight" name[422,436] value[438,442]
      value: Ident[438,442] value="bold"
  rules[2]: QualifiedRule[510,542] block[515,542]
    prelude[0]: Delim[510,511] value="."
    prelude[1]: Ident[511,514] value="t03"
    prelude[2]: Whitespace[514,515] value=" "
    declarations: Declaration[517,541] name="margin" name[517,523] value[525,540]
      value[0]: Dimension[525,528] name="px" value=0 integer name[526,528] value[525,526]
      value[1]: Whitespace[528,529] value=" "
      value[2]: Dimension[529,532] name="px" value=0 integer name[530,532] value[529,530]
      value[3]: Whitespace[532,533] value=" "
      value[4]: Dimension[533,536] name="px" value=0 integer name[534,536] value[533,534]
      value[5]: Whitespace[536,537] value=" "
      value[6]: Dimension[537,540] name="px" value=0 integer name[538,540] value[537,538]
  rules[3]: QualifiedRule[593,628] block[598,628]
    prelude[0]: Delim[593,594] value="."
    prelude[1]: Ident[594,597] value="t04"
    prelude[2]: Whitespace[597,598] value=" "
    declarations: Declaration[600,627] name="margin" name[600,609] value[611,626]
      value[0]: Dimension[611,614] name="px" value=0 integer name[612,614] value[611,612]
      value[1]: Whitespace[614,615] value=" "
      value[2]: Dimension[615,618] name="px" value=0 integer name[616,618] value[615,616]
      value[3]: Whitespace[618,619] value=" "
      value[4]: Dimension[619,622] name="px" value=0 integer name[620,622] value[619,620]
      value[5]: Whitespace[622,623] value=" "
      value[6]: Dimension[623,626] name="px" value=0 integer name[624,626] value[623,624]
  rules[4]: QualifiedRule[682,714] block[687,714]
    prelude[0]: Delim[682,683] value="."
    prelude[1]: Ident[683,686] value="t05"
    prelude[2]: Whitespace[686,687] value=" "
    declarations: Declaration[689,713] name="--kept" name[689,695] value[697,712]
      value[0]: Dimension[697,700] name="px" value=0 integer name[698,700] value[697,698]
      value[1]: Whitespace[700,701] value=" "
      value[2]: Dimension[701,704] name="px" value=0 integer name[702,704] value[701,702]
      value[3]: Whitespace[704,705] value=" "
      value[4]: Dimension[705,708] name="px" value=0 integer name[706,708] value[705,706]
      value[5]: Whitespace[708,709] value=" "
      value[6]: Dimension[709,712] name="px" value=0 integer name[710,712] value[709,710]
  rules[5]: QualifiedRule[775,810] block[780,810]
    prelude[0]: Delim[775,776] value="."
    prelude[1]: Ident[776,779] value="t06"
    prelude[2]: Whitespace[779,780] value=" "
    declarations: Declaration[782,809] name="--kept" name[782,791] value[793,808]
      value[0]: Dimension[793,796] name="px" value=0 integer name[794,796] value[793,794]
      value[1]: Whitespace[796,797] value=" "
      value[2]: Dimension[797,800] name="px" value=0 integer name[798,800] value[797,798]
      value[3]: Whitespace[800,801] value=" "
      value[4]: Dimension[801,804] name="px" value=0 integer name[802,804] value[801,802]
      value[5]: Whitespace[804,805] value=" "
      value[6]: Dimension[805,808] name="px" value=0 integer name[806,808] value[805,806]
  rules[6]: QualifiedRule[877,905] block[882,905]
    prelude[0]: Delim[877,878] value="."
    prelude[1]: Ident[878,881] value="t07"
    prelude[2]: Whitespace[881,882] value=" "
    declarations: Declaration[884,904] name="-webkit-box-flex" name[884,900] value[902,903]
      value: Number[902,903] value=1 integer value[902,903]
  rules[7]: QualifiedRule[956,987] block[961,987]
    prelude[0]: Delim[956,957] value="."
    prelude[1]: Ident[957,960] value="t08"
    prelude[2]: Whitespace[960,961] value=" "
    declarations: Declaration[963,986] name="-webkit-box-flex" name[963,982] value[984,985]
      value: Number[984,985] value=1 integer value[984,985]
  rules[8]: QualifiedRule[1076,1097] block[1081,1097]
    prelude[0]: Delim[1076,1077] value="."
    prelude[1]: Ident[1077,1080] value="t09"
    prelude[2]: Whitespace[1080,1081] value=" "
    declarations: Declaration[1083,1096] name="z-index" name[1083,1090] value[1092,1095]
      value: Number[1092,1095] value=1 value[1092,1095]
  rules[9]: QualifiedRule[1175,1199] block[1180,1199]
    prelude[0]: Delim[1175,1176] value="."
    prelude[1]: Ident[1176,1179] value="t10"
    prelude[2]: Whitespace[1179,1180] value=" "
    declarations: Declaration[1182,1198] name="z-index" name[1182,1192] value[1194,1197]
      value: Number[1194,1197] value=1 value[1194,1197]
  rules[10]: QualifiedRule[1263,1288] block[1268,1288]
    prelude[0]: Delim[1263,1264] value="."
    prelude[1]: Ident[1264,1267] value="t11"
    prelude[2]: Whitespace[1267,1268] value=" "
    declarations: Declaration[1270,1287] name="font-family" name[1270,1281] value[1283,1286]
      value[0]: Ident[1283,1284] value="A"
      value[1]: Whitespace[1284,1285] value=" "
      value[2]: Ident[1285,1286] value="B"
  rules[11]: QualifiedRule[1341,1369] block[1346,1369]
    prelude[0]: Delim[1341,1342] value="."
    prelude[1]: Ident[1342,1345] value="t12"
    prelude[2]: Whitespace[1345,1346] value=" "
    declarations: Declaration[1348,1368] name="font-family" name[1348,1362] value[1364,1367]
      value[0]: Ident[1364,1365] value="A"
      value[1]: Whitespace[1365,1366] value=" "
      value[2]: Ident[1366,1367] value="B"
```

## prints {"mode":"beautify"}: code

```
/* A property name may be written with the escapes §4.3.7 resolves, so `\63 olor`
   is `color`. Every per-property rule has to read the name it means: the pairs
   below write the same declaration twice and each pair has to minify alike,
   apart from the escape the printed name keeps. */

/*! the value rules a property name selects */
.t01 {
  font-weight: bold;
}
/*! the same property, spelled with an escape */
.t02 {
  \66 ont-weight: bold;
}
/*! a shorthand whose value repeats what the notation implies */
.t03 {
  margin: 0px 0px 0px 0px;
}
/*! the same shorthand, spelled with an escape */
.t04 {
  \6d argin: 0px 0px 0px 0px;
}
/*! a custom property's value is kept as authored */
.t05 {
  --kept: 0px 0px 0px 0px;
}
/*! the same custom property, its leading dashes escaped */
.t06 {
  \2d -kept: 0px 0px 0px 0px;
}
/*! a prefixed spelling reads through to the standard property */
.t07 {
  -webkit-box-flex: 1;
}
/*! the same prefixed spelling, with an escape */
.t08 {
  -\77 ebkit-box-flex: 1;
}
/*! an integer property keeps a value that is not an integer, so the engine drops it */
.t09 {
  z-index: 1.0;
}
/*! the same, spelled with an escape: still not an integer, still dropped */
.t10 {
  \7a -index: 1.0;
}
/*! a family list is read as one, not folded into a keyword */
.t11 {
  font-family: A B;
}
/*! the same family list, spelled with an escape */
.t12 {
  \66 ont-family: A B;
}

```

## prints {"mode":"minify"}: code

```
/*! the value rules a property name selects */.t01{font-weight:700}/*! the same property, spelled with an escape */.t02{font-weight:700}/*! a shorthand whose value repeats what the notation implies */.t03{margin:0}/*! the same shorthand, spelled with an escape */.t04{margin:0}/*! a custom property's value is kept as authored */.t05{--kept:0px 0px 0px 0px}/*! the same custom property, its leading dashes escaped */.t06{--kept:0px 0px 0px 0px}/*! a prefixed spelling reads through to the standard property */.t07{-webkit-box-flex:1}/*! the same prefixed spelling, with an escape */.t08{-webkit-box-flex:1}/*! an integer property keeps a value that is not an integer, so the engine drops it */.t09{z-index:1.0}/*! the same, spelled with an escape: still not an integer, still dropped */.t10{z-index:1.0}/*! a family list is read as one, not folded into a keyword */.t11{font-family:A B}/*! the same family list, spelled with an escape */.t12{font-family:A B}
```

## prints {"mode":"copy"}: code

```
/* A property name may be written with the escapes §4.3.7 resolves, so `\63 olor`
   is `color`. Every per-property rule has to read the name it means: the pairs
   below write the same declaration twice and each pair has to minify alike,
   apart from the escape the printed name keeps. */

/*! the value rules a property name selects */
.t01 { font-weight: bold }
/*! the same property, spelled with an escape */
.t02 { \66 ont-weight: bold }
/*! a shorthand whose value repeats what the notation implies */
.t03 { margin: 0px 0px 0px 0px }
/*! the same shorthand, spelled with an escape */
.t04 { \6d argin: 0px 0px 0px 0px }
/*! a custom property's value is kept as authored */
.t05 { --kept: 0px 0px 0px 0px }
/*! the same custom property, its leading dashes escaped */
.t06 { \2d -kept: 0px 0px 0px 0px }
/*! a prefixed spelling reads through to the standard property */
.t07 { -webkit-box-flex: 1 }
/*! the same prefixed spelling, with an escape */
.t08 { -\77 ebkit-box-flex: 1 }
/*! an integer property keeps a value that is not an integer, so the engine drops it */
.t09 { z-index: 1.0 }
/*! the same, spelled with an escape: still not an integer, still dropped */
.t10 { \7a -index: 1.0 }
/*! a family list is read as one, not folded into a keyword */
.t11 { font-family: A B }
/*! the same family list, spelled with an escape */
.t12 { \66 ont-family: A B }

```
