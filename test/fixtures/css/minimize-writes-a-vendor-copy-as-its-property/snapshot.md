## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,16] colon[16,17] whitespace[17,18] function[18,31|18,30] number[31,35]number comma[35,36] whitespace[36,37] number[37,40]number comma[40,41] whitespace[41,42] number[42,46]number comma[46,47] whitespace[47,48] number[48,49]integer right-parenthesis[49,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] delim[53,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,76] colon[76,77] whitespace[77,78] function[78,84|78,83] number[84,85]integer comma[85,86] whitespace[86,87] ident[87,90] right-parenthesis[90,91] whitespace[91,92] right-curly-bracket[92,93] whitespace[93,94] delim[94,95] ident[95,96] whitespace[96,97] left-curly-bracket[97,98] whitespace[98,99] ident[99,113] colon[113,114] whitespace[114,115] number[115,117]number whitespace[117,118] right-curly-bracket[118,119] whitespace[119,120] delim[120,121] ident[121,122] whitespace[122,123] left-curly-bracket[123,124] whitespace[124,125] ident[125,133] colon[133,134] whitespace[134,135] number[135,138]number whitespace[138,139] right-curly-bracket[139,140] whitespace[140,141] delim[141,142] ident[142,143] whitespace[143,144] left-curly-bracket[144,145] whitespace[145,146] ident[146,151] colon[151,152] whitespace[152,153] number[153,155]number whitespace[155,156] right-curly-bracket[156,157] whitespace[157,158] delim[158,159] ident[159,160] whitespace[160,161] left-curly-bracket[161,162] whitespace[162,163] ident[163,174] colon[174,175] whitespace[175,176] function[176,181|176,180] number[181,182]integer whitespace[182,183] delim[183,184] whitespace[184,185] number[185,186]integer right-parenthesis[186,187] whitespace[187,188] right-curly-bracket[188,189] whitespace[189,190] comment[190,240|192,238|190,192]/* whitespace[240,241] delim[241,242] ident[242,243] whitespace[243,244] left-curly-bracket[244,245] whitespace[245,246] ident[246,256] colon[256,257] whitespace[257,258] delim[258,259] ident[259,268] semicolon[268,269] whitespace[269,270] ident[270,280] colon[280,281] whitespace[281,282] dimension[282,285|282,283|283,285]integer semicolon[285,286] whitespace[286,287] ident[287,299] colon[299,300] whitespace[300,301] dimension[301,304|301,302|302,304]integer semicolon[304,305] whitespace[305,306] ident[306,319] colon[319,320] whitespace[320,321] dimension[321,324|321,322|322,324]integer semicolon[324,325] whitespace[325,326] ident[326,337] colon[337,338] whitespace[338,339] dimension[339,342|339,340|340,342]integer whitespace[342,343] right-curly-bracket[343,344] whitespace[344,345] comment[345,401|347,399|345,347]/* whitespace[401,402] delim[402,403] ident[403,404] whitespace[404,405] left-curly-bracket[405,406] whitespace[406,407] ident[407,427] colon[427,428] whitespace[428,429] ident[429,438] semicolon[438,439] whitespace[439,440] ident[440,465] colon[465,466] whitespace[466,467] dimension[467,470|467,468|468,470]integer semicolon[470,471] whitespace[471,472] ident[472,493] colon[493,494] whitespace[494,495] ident[495,501] whitespace[501,502] right-curly-bracket[502,503] whitespace[503,504] delim[504,505] ident[505,506] whitespace[506,507] left-curly-bracket[507,508] whitespace[508,509] ident[509,530] colon[530,531] whitespace[531,532] ident[532,538] whitespace[538,539] right-curly-bracket[539,540] whitespace[540,541] comment[541,586|543,584|541,543]/* whitespace[586,587] delim[587,588] ident[588,589] whitespace[589,590] left-curly-bracket[590,591] whitespace[591,592] ident[592,604] colon[604,605] whitespace[605,606] dimension[606,609|606,607|607,609]integer semicolon[609,610] whitespace[610,611] ident[611,630] colon[630,631] whitespace[631,632] function[632,636|632,635] ident[636,642] comma[642,643] whitespace[643,644] left-parenthesis[644,645] right-parenthesis[645,646] right-square-bracket[646,647] right-parenthesis[647,648] whitespace[648,649] right-curly-bracket[649,650] whitespace[650,651] delim[651,652] ident[652,653] whitespace[653,654] left-curly-bracket[654,655] whitespace[655,656] ident[656,673] colon[673,674] whitespace[674,675] number[675,676]integer semicolon[676,677] whitespace[677,678] delim[678,679] colon[679,680] ident[680,685] whitespace[685,686] left-curly-bracket[686,687] whitespace[687,688] ident[688,691] colon[691,692] whitespace[692,693] number[693,694]integer whitespace[694,695] right-curly-bracket[695,696] whitespace[696,697] right-curly-bracket[697,698] whitespace[698,699] end=699
```

## parses: tree

```
Stylesheet[0,699]
  rules[0]: QualifiedRule[0,52] block[3,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,51] name="mask-border" name[5,16] value[18,50]
      value: Function[18,50] name="cubic-bezier" name[18,30]
        value[0]: Number[31,35] value=0.25 value[31,35]
        value[1]: Comma[35,36] value=","
        value[2]: Whitespace[36,37] value=" "
        value[3]: Number[37,40] value=0.1 value[37,40]
        value[4]: Comma[40,41] value=","
        value[5]: Whitespace[41,42] value=" "
        value[6]: Number[42,46] value=0.25 value[42,46]
        value[7]: Comma[46,47] value=","
        value[8]: Whitespace[47,48] value=" "
        value[9]: Number[48,49] value=1 integer value[48,49]
  rules[1]: QualifiedRule[53,93] block[56,93]
    prelude[0]: Delim[53,54] value="."
    prelude[1]: Ident[54,55] value="b"
    prelude[2]: Whitespace[55,56] value=" "
    declarations: Declaration[58,92] name="mask-border-source" name[58,76] value[78,91]
      value: Function[78,91] name="steps" name[78,83]
        value[0]: Number[84,85] value=1 integer value[84,85]
        value[1]: Comma[85,86] value=","
        value[2]: Whitespace[86,87] value=" "
        value[3]: Ident[87,90] value="end"
  rules[2]: QualifiedRule[94,119] block[97,119]
    prelude[0]: Delim[94,95] value="."
    prelude[1]: Ident[95,96] value="c"
    prelude[2]: Whitespace[96,97] value=" "
    declarations: Declaration[99,118] name="box-flex-group" name[99,113] value[115,117]
      value: Number[115,117] value=0 value[115,117]
  rules[3]: QualifiedRule[120,140] block[123,140]
    prelude[0]: Delim[120,121] value="."
    prelude[1]: Ident[121,122] value="d"
    prelude[2]: Whitespace[122,123] value=" "
    declarations: Declaration[125,139] name="tab-size" name[125,133] value[135,138]
      value: Number[135,138] value=1 value[135,138]
  rules[4]: QualifiedRule[141,157] block[144,157]
    prelude[0]: Delim[141,142] value="."
    prelude[1]: Ident[142,143] value="e"
    prelude[2]: Whitespace[143,144] value=" "
    declarations: Declaration[146,156] name="order" name[146,151] value[153,155]
      value: Number[153,155] value=0 value[153,155]
  rules[5]: QualifiedRule[158,189] block[161,189]
    prelude[0]: Delim[158,159] value="."
    prelude[1]: Ident[159,160] value="f"
    prelude[2]: Whitespace[160,161] value=" "
    declarations: Declaration[163,188] name="perspective" name[163,174] value[176,187]
      value: Function[176,187] name="calc" name[176,180]
        value[0]: Number[181,182] value=2 integer value[181,182]
        value[1]: Whitespace[182,183] value=" "
        value[2]: Delim[183,184] value="*"
        value[3]: Whitespace[184,185] value=" "
        value[4]: Number[185,186] value=3 integer value[185,186]
  rules[6]: QualifiedRule[241,344] block[244,344]
    prelude[0]: Delim[241,242] value="."
    prelude[1]: Ident[242,243] value="g"
    prelude[2]: Whitespace[243,244] value=" "
    declarations[0]: Declaration[246,268] name="margin-top" important name[246,256]
    declarations[1]: Declaration[270,285] name="margin-top" name[270,280] value[282,285]
      value: Dimension[282,285] name="px" value=1 integer name[283,285] value[282,283]
    declarations[2]: Declaration[287,304] name="margin-right" name[287,299] value[301,304]
      value: Dimension[301,304] name="px" value=2 integer name[302,304] value[301,302]
    declarations[3]: Declaration[306,324] name="margin-bottom" name[306,319] value[321,324]
      value: Dimension[321,324] name="px" value=3 integer name[322,324] value[321,322]
    declarations[4]: Declaration[326,343] name="margin-left" name[326,337] value[339,342]
      value: Dimension[339,342] name="px" value=4 integer name[340,342] value[339,340]
  rules[7]: QualifiedRule[402,503] block[405,503]
    prelude[0]: Delim[402,403] value="."
    prelude[1]: Ident[403,404] value="h"
    prelude[2]: Whitespace[404,405] value=" "
    declarations[0]: Declaration[407,438] name="text-decoration-line" name[407,427] value[429,438]
      value: Ident[429,438] value="underline"
    declarations[1]: Declaration[440,470] name="text-decoration-thickness" name[440,465] value[467,470]
      value: Dimension[467,470] name="px" value=1 integer name[468,470] value[467,468]
    declarations[2]: Declaration[472,502] name="text-decoration-color" name[472,493] value[495,501]
      value: Ident[495,501] value="purple"
  rules[8]: QualifiedRule[504,540] block[507,540]
    prelude[0]: Delim[504,505] value="."
    prelude[1]: Ident[505,506] value="h"
    prelude[2]: Whitespace[506,507] value=" "
    declarations: Declaration[509,539] name="text-decoration-style" name[509,530] value[532,538]
      value: Ident[532,538] value="double"
  rules[9]: QualifiedRule[587,650] block[590,650]
    prelude[0]: Delim[587,588] value="."
    prelude[1]: Ident[588,589] value="i"
    prelude[2]: Whitespace[589,590] value=" "
    declarations[0]: Declaration[592,609] name="border-width" name[592,604] value[606,609]
      value: Dimension[606,609] name="px" value=2 integer name[607,609] value[606,607]
    declarations[1]: Declaration[611,649] name="border-bottom-width" name[611,630] value[632,648]
      value: Function[632,648] name="var" name[632,635]
        value[0]: Ident[636,642] value="--name"
        value[1]: Comma[642,643] value=","
        value[2]: Whitespace[643,644] value=" "
        value[3]: SimpleBlock[644,646] value="("
        value[4]: RightSquareBracket[646,647] value="]"
  rules[10]: QualifiedRule[651,698] block[654,698]
    prelude[0]: Delim[651,652] value="."
    prelude[1]: Ident[652,653] value="i"
    prelude[2]: Whitespace[653,654] value=" "
    declarations: Declaration[656,676] name="border-left-width" name[656,673] value[675,676]
      value: Number[675,676] value=0 integer value[675,676]
    rules: QualifiedRule[678,696] block[686,696]
      prelude[0]: Delim[678,679] value="&"
      prelude[1]: Colon[679,680] value=":"
      prelude[2]: Ident[680,685] value="hover"
      prelude[3]: Whitespace[685,686] value=" "
      declarations: Declaration[688,695] name="top" name[688,691] value[693,694]
        value: Number[693,694] value=0 integer value[693,694]
```

## prints {"mode":"beautify"}: code

```
.a {
  mask-border: cubic-bezier(0.25, 0.1, 0.25, 1);
}
.b {
  mask-border-source: steps(1, end);
}
.c {
  box-flex-group: 0.0;
}
.d {
  tab-size: 1.0;
}
.e {
  order: 0.0;
}
.f {
  perspective: calc(2 * 3);
}
/* A write that prints nothing repeats nothing. */
.g {
  margin-top:  !important;
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
}
/* A joined shorthand is lowered as a written one is. */
.h {
  text-decoration-line: underline;
  text-decoration-thickness: 1px;
  text-decoration-color: purple;
}
.h {
  text-decoration-style: double;
}
/* A closer of another kind ends no block. */
.i {
  border-width: 2px;
  border-bottom-width: var(--name, ()]);
}
.i {
  border-left-width: 0;
  &:hover {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{mask-border:cubic-bezier(.25,.1,.25,1)}.b{mask-border-source:steps(1,end)}.c{box-flex-group:.0}.d{tab-size:1.0}.e{order:.0}.f{perspective:calc(6)}.g{margin:1px 2px 3px 4px}.h{text-decoration:underline double purple 1px}.i{border-width:2px 2px 2px 0;border-bottom-width:var(--name,()]);&:hover{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60","safari 9","firefox 60"]}}: code

```
.a{-webkit-mask-box-image:cubic-bezier(.25,.1,.25,1);mask-border:cubic-bezier(.25,.1,.25,1)}.b{-webkit-mask-box-image-source:steps(1,end);mask-border-source:steps(1,end)}.c{-webkit-box-flex-group:.0;box-flex-group:.0}.d{-moz-tab-size:1.0;tab-size:1.0}.e{order:.0}.f{perspective:calc(6)}.g{margin:1px 2px 3px 4px}.h{-webkit-text-decoration-line:underline;text-decoration-line:underline;text-decoration-thickness:1px;-webkit-text-decoration-color:purple;text-decoration-color:purple;-webkit-text-decoration-style:double;text-decoration-style:double}.i{border-width:2px 2px 2px 0;border-bottom-width:var(--name,() ]);&:hover{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a{-webkit-mask-box-image:cubic-bezier(.25,.1,.25,1);mask-border:cubic-bezier(.25,.1,.25,1)}.b{-webkit-mask-box-image-source:steps(1,end);mask-border-source:steps(1,end)}.c{box-flex-group:.0}.d{tab-size:1.0}.e{order:.0}.f{perspective:calc(6)}.g{margin:1px 2px 3px 4px}.h{text-decoration:underline double purple 1px}.i{border-width:2px 2px 2px 0;border-bottom-width:var(--name,()])}.i:hover{top:0}
```

## prints {"mode":"copy"}: code

```
.a { mask-border: cubic-bezier(0.25, 0.1, 0.25, 1) }
.b { mask-border-source: steps(1, end) }
.c { box-flex-group: .0 }
.d { tab-size: 1.0 }
.e { order: .0 }
.f { perspective: calc(2 * 3) }
/* A write that prints nothing repeats nothing. */
.g { margin-top: !important; margin-top: 1px; margin-right: 2px; margin-bottom: 3px; margin-left: 4px }
/* A joined shorthand is lowered as a written one is. */
.h { text-decoration-line: underline; text-decoration-thickness: 1px; text-decoration-color: purple }
.h { text-decoration-style: double }
/* A closer of another kind ends no block. */
.i { border-width: 2px; border-bottom-width: var(--name, ()]) }
.i { border-left-width: 0; &:hover { top: 0 } }

```
