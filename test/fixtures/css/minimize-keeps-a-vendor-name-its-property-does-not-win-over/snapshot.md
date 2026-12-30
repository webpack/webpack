## tokenizes: tokens

```
comment[0,59|2,57|0,2]/* whitespace[59,60] delim[60,61] ident[61,62] whitespace[62,63] left-curly-bracket[63,64] whitespace[64,65] ident[65,84] colon[84,85] whitespace[85,86] dimension[86,89|86,87|87,89]integer whitespace[89,90] right-curly-bracket[90,91] whitespace[91,92] delim[92,93] ident[93,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,97] ident[97,117] colon[117,118] whitespace[118,119] dimension[119,122|119,120|120,122]integer whitespace[122,123] right-curly-bracket[123,124] whitespace[124,125] delim[125,126] ident[126,127] whitespace[127,128] left-curly-bracket[128,129] whitespace[129,130] ident[130,152] colon[152,153] whitespace[153,154] ident[154,160] whitespace[160,161] delim[161,162] ident[162,171] whitespace[171,172] right-curly-bracket[172,173] whitespace[173,174] delim[174,175] ident[175,176] whitespace[176,177] left-curly-bracket[177,178] whitespace[178,179] ident[179,193] colon[193,194] whitespace[194,195] ident[195,198] whitespace[198,199] right-curly-bracket[199,200] whitespace[200,201] comment[201,260|203,258|201,203]/* whitespace[260,261] delim[261,262] ident[262,263] whitespace[263,264] left-curly-bracket[264,265] whitespace[265,266] ident[266,283] colon[283,284] whitespace[284,285] dimension[285,288|285,286|286,288]integer whitespace[288,289] right-curly-bracket[289,290] whitespace[290,291] delim[291,292] ident[292,293] whitespace[293,294] left-curly-bracket[294,295] whitespace[295,296] ident[296,314] colon[314,315] whitespace[315,316] number[316,317]integer semicolon[317,318] whitespace[318,319] ident[319,338] colon[338,339] whitespace[339,340] dimension[340,343|340,341|341,343]integer whitespace[343,344] right-curly-bracket[344,345] whitespace[345,346] delim[346,347] ident[347,348] whitespace[348,349] left-curly-bracket[349,350] whitespace[350,351] ident[351,366] colon[366,367] whitespace[367,368] ident[368,374] whitespace[374,375] right-curly-bracket[375,376] whitespace[376,377] delim[377,378] ident[378,379] whitespace[379,380] left-curly-bracket[380,381] whitespace[381,382] ident[382,405] colon[405,406] whitespace[406,407] ident[407,415] semicolon[415,416] whitespace[416,417] ident[417,430] colon[430,431] whitespace[431,432] ident[432,440] whitespace[440,441] right-curly-bracket[441,442] whitespace[442,443] delim[443,444] ident[444,445] whitespace[445,446] left-curly-bracket[446,447] whitespace[447,448] ident[448,457] colon[457,458] whitespace[458,459] ident[459,465] semicolon[465,466] whitespace[466,467] ident[467,484] colon[484,485] whitespace[485,486] ident[486,490] semicolon[490,491] whitespace[491,492] ident[492,506] colon[506,507] whitespace[507,508] ident[508,514] whitespace[514,515] right-curly-bracket[515,516] whitespace[516,517] comment[517,573|519,571|517,519]/* whitespace[573,574] delim[574,575] ident[575,576] whitespace[576,577] left-curly-bracket[577,578] whitespace[578,579] ident[579,596] colon[596,597] whitespace[597,598] ident[598,602] semicolon[602,603] whitespace[603,604] ident[604,623] colon[623,624] whitespace[624,625] ident[625,629] semicolon[629,630] whitespace[630,631] ident[631,656] colon[656,657] whitespace[657,658] ident[658,662] whitespace[662,663] right-curly-bracket[663,664] whitespace[664,665] comment[665,701|667,699|665,667]/* whitespace[701,702] delim[702,703] ident[703,704] whitespace[704,705] left-curly-bracket[705,706] whitespace[706,707] ident[707,727] colon[727,728] whitespace[728,729] dimension[729,732|729,730|730,732]integer whitespace[732,733] right-curly-bracket[733,734] whitespace[734,735] delim[735,736] ident[736,737] whitespace[737,738] left-curly-bracket[738,739] whitespace[739,740] ident[740,759] colon[759,760] whitespace[760,761] dimension[761,764|761,762|762,764]integer whitespace[764,765] right-curly-bracket[765,766] whitespace[766,767] delim[767,768] ident[768,769] whitespace[769,770] left-curly-bracket[770,771] whitespace[771,772] ident[772,785] colon[785,786] whitespace[786,787] dimension[787,790|787,788|788,790]integer semicolon[790,791] whitespace[791,792] ident[792,810] colon[810,811] whitespace[811,812] dimension[812,815|812,813|813,815]integer semicolon[815,816] whitespace[816,817] ident[817,838] colon[838,839] whitespace[839,840] dimension[840,843|840,841|841,843]integer whitespace[843,844] right-curly-bracket[844,845] whitespace[845,846] end=846
```

## parses: tree

```
Stylesheet[59,846]
  rules[0]: QualifiedRule[60,91] block[63,91]
    prelude[0]: Delim[60,61] value="."
    prelude[1]: Ident[61,62] value="a"
    prelude[2]: Whitespace[62,63] value=" "
    declarations: Declaration[65,90] name="margin-inline-start" name[65,84] value[86,89]
      value: Dimension[86,89] name="px" value=1 integer name[87,89] value[86,87]
  rules[1]: QualifiedRule[92,124] block[95,124]
    prelude[0]: Delim[92,93] value="."
    prelude[1]: Ident[93,94] value="a"
    prelude[2]: Whitespace[94,95] value=" "
    declarations: Declaration[97,123] name="-webkit-margin-start" name[97,117] value[119,122]
      value: Dimension[119,122] name="px" value=2 integer name[120,122] value[119,120]
  rules[2]: QualifiedRule[125,173] block[128,173]
    prelude[0]: Delim[125,126] value="."
    prelude[1]: Ident[126,127] value="b"
    prelude[2]: Whitespace[127,128] value=" "
    declarations: Declaration[130,172] name="-webkit-flex-direction" important name[130,152] value[154,160]
      value: Ident[154,160] value="column"
  rules[3]: QualifiedRule[174,200] block[177,200]
    prelude[0]: Delim[174,175] value="."
    prelude[1]: Ident[175,176] value="b"
    prelude[2]: Whitespace[176,177] value=" "
    declarations: Declaration[179,199] name="flex-direction" name[179,193] value[195,198]
      value: Ident[195,198] value="row"
  rules[4]: QualifiedRule[261,290] block[264,290]
    prelude[0]: Delim[261,262] value="."
    prelude[1]: Ident[262,263] value="c"
    prelude[2]: Whitespace[263,264] value=" "
    declarations: Declaration[266,289] name="margin-inline-end" name[266,283] value[285,288]
      value: Dimension[285,288] name="px" value=1 integer name[286,288] value[285,286]
  rules[5]: QualifiedRule[291,345] block[294,345]
    prelude[0]: Delim[291,292] value="."
    prelude[1]: Ident[292,293] value="c"
    prelude[2]: Whitespace[293,294] value=" "
    declarations[0]: Declaration[296,317] name="-webkit-margin-end" name[296,314] value[316,317]
      value: Number[316,317] value=0 integer value[316,317]
    declarations[1]: Declaration[319,344] name="margin-inline-start" name[319,338] value[340,343]
      value: Dimension[340,343] name="px" value=2 integer name[341,343] value[340,341]
  rules[6]: QualifiedRule[346,376] block[349,376]
    prelude[0]: Delim[346,347] value="."
    prelude[1]: Ident[347,348] value="d"
    prelude[2]: Whitespace[348,349] value=" "
    declarations: Declaration[351,375] name="justify-content" name[351,366] value[368,374]
      value: Ident[368,374] value="normal"
  rules[7]: QualifiedRule[377,442] block[380,442]
    prelude[0]: Delim[377,378] value="."
    prelude[1]: Ident[378,379] value="d"
    prelude[2]: Whitespace[379,380] value=" "
    declarations[0]: Declaration[382,415] name="-webkit-justify-content" name[382,405] value[407,415]
      value: Ident[407,415] value="flex-end"
    declarations[1]: Declaration[417,441] name="align-content" name[417,430] value[432,440]
      value: Ident[432,440] value="flex-end"
  rules[8]: QualifiedRule[443,516] block[446,516]
    prelude[0]: Delim[443,444] value="."
    prelude[1]: Ident[444,445] value="e"
    prelude[2]: Whitespace[445,446] value=" "
    declarations[0]: Declaration[448,465] name="flex-flow" name[448,457] value[459,465]
      value: Ident[459,465] value="nowrap"
    declarations[1]: Declaration[467,490] name="-webkit-flex-flow" name[467,484] value[486,490]
      value: Ident[486,490] value="wrap"
    declarations[2]: Declaration[492,515] name="flex-direction" name[492,506] value[508,514]
      value: Ident[508,514] value="column"
  rules[9]: QualifiedRule[574,664] block[577,664]
    prelude[0]: Delim[574,575] value="."
    prelude[1]: Ident[575,576] value="f"
    prelude[2]: Whitespace[576,577] value=" "
    declarations[0]: Declaration[579,602] name="column-rule-color" name[579,596] value[598,602]
      value: Ident[598,602] value="blue"
    declarations[1]: Declaration[604,629] name="-webkit-column-rule" name[604,623] value[625,629]
      value: Ident[625,629] value="none"
    declarations[2]: Declaration[631,663] name="-webkit-column-rule-color" name[631,656] value[658,662]
      value: Ident[658,662] value="blue"
  rules[10]: QualifiedRule[702,734] block[705,734]
    prelude[0]: Delim[702,703] value="."
    prelude[1]: Ident[703,704] value="g"
    prelude[2]: Whitespace[704,705] value=" "
    declarations: Declaration[707,733] name="-webkit-margin-start" name[707,727] value[729,732]
      value: Dimension[729,732] name="px" value=2 integer name[730,732] value[729,730]
  rules[11]: QualifiedRule[735,766] block[738,766]
    prelude[0]: Delim[735,736] value="."
    prelude[1]: Ident[736,737] value="g"
    prelude[2]: Whitespace[737,738] value=" "
    declarations: Declaration[740,765] name="margin-inline-start" name[740,759] value[761,764]
      value: Dimension[761,764] name="px" value=1 integer name[762,764] value[761,762]
  rules[12]: QualifiedRule[767,845] block[770,845]
    prelude[0]: Delim[767,768] value="."
    prelude[1]: Ident[768,769] value="h"
    prelude[2]: Whitespace[769,770] value=" "
    declarations[0]: Declaration[772,790] name="border-radius" name[772,785] value[787,790]
      value: Dimension[787,790] name="px" value=1 integer name[788,790] value[787,788]
    declarations[1]: Declaration[792,815] name="-moz-border-radius" name[792,810] value[812,815]
      value: Dimension[812,815] name="px" value=1 integer name[813,815] value[812,813]
    declarations[2]: Declaration[817,844] name="-webkit-border-radius" name[817,838] value[840,843]
      value: Dimension[840,843] name="px" value=1 integer name[841,843] value[840,841]
```

## prints {"mode":"beautify"}: code

```
/* A later vendor name wins over the property it copies. */
.a {
  margin-inline-start: 1px;
}
.a {
  -webkit-margin-start: 2px;
}
.b {
  -webkit-flex-direction: column !important;
}
.b {
  flex-direction: row;
}
/* Neither a merge nor a fold steps over one that stays. */
.c {
  margin-inline-end: 1px;
}
.c {
  -webkit-margin-end: 0;
  margin-inline-start: 2px;
}
.d {
  justify-content: normal;
}
.d {
  -webkit-justify-content: flex-end;
  align-content: flex-end;
}
.e {
  flex-flow: nowrap;
  -webkit-flex-flow: wrap;
  flex-direction: column;
}
/* The same value again, but written over in between. */
.f {
  column-rule-color: blue;
  -webkit-column-rule: none;
  -webkit-column-rule-color: blue;
}
/* Nothing here is left standing. */
.g {
  -webkit-margin-start: 2px;
}
.g {
  margin-inline-start: 1px;
}
.h {
  border-radius: 1px;
  -moz-border-radius: 1px;
  -webkit-border-radius: 1px;
}

```

## prints {"mode":"minify"}: code

```
.a{margin-inline-start:1px;-webkit-margin-start:2px}.b{-webkit-flex-direction:column!important;flex-direction:row}.c{margin-inline:2px 1px;-webkit-margin-end:0}.d{place-content:flex-end normal;-webkit-justify-content:flex-end}.e{flex-flow:nowrap;-webkit-flex-flow:wrap;flex-direction:column}.f{column-rule-color:blue;-webkit-column-rule:blue}.g{-webkit-margin-start:2px;margin-inline-start:1px}.h{border-radius:1px;-moz-border-radius:1px;-webkit-border-radius:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a{margin-inline-start:1px;-webkit-margin-start:2px}.b{-webkit-flex-direction:column!important;flex-direction:row}.c{margin-inline:2px 1px;-webkit-margin-end:0}.d{place-content:flex-end normal;-webkit-justify-content:flex-end}.e{flex-flow:nowrap;-webkit-flex-flow:wrap;flex-direction:column}.f{column-rule-color:blue;-webkit-column-rule:blue}.g{margin-inline-start:1px}.h{border-radius:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60","safari 11"]}}: code

```
.a{margin-inline-start:1px;-webkit-margin-start:2px}.b{-webkit-flex-direction:column!important;flex-direction:row}.c{-webkit-margin-end:1px;margin-inline-end:1px}.c{-webkit-margin-end:0;-webkit-margin-start:2px;margin-inline-start:2px}.d{place-content:flex-end normal;-webkit-justify-content:flex-end}.e{flex-flow:nowrap;-webkit-flex-flow:wrap;flex-direction:column}.f{column-rule-color:blue;-webkit-column-rule:blue}.g{-webkit-margin-start:1px;margin-inline-start:1px}.h{border-radius:1px}
```

## prints {"mode":"copy"}: code

```
/* A later vendor name wins over the property it copies. */
.a { margin-inline-start: 1px }
.a { -webkit-margin-start: 2px }
.b { -webkit-flex-direction: column !important }
.b { flex-direction: row }
/* Neither a merge nor a fold steps over one that stays. */
.c { margin-inline-end: 1px }
.c { -webkit-margin-end: 0; margin-inline-start: 2px }
.d { justify-content: normal }
.d { -webkit-justify-content: flex-end; align-content: flex-end }
.e { flex-flow: nowrap; -webkit-flex-flow: wrap; flex-direction: column }
/* The same value again, but written over in between. */
.f { column-rule-color: blue; -webkit-column-rule: none; -webkit-column-rule-color: blue }
/* Nothing here is left standing. */
.g { -webkit-margin-start: 2px }
.g { margin-inline-start: 1px }
.h { border-radius: 1px; -moz-border-radius: 1px; -webkit-border-radius: 1px }

```
