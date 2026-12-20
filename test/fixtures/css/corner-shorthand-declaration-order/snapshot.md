## tokenizes: tokens

```
colon[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,11] colon[11,12] whitespace[12,13] dimension[13,17|13,15|15,17]integer semicolon[17,18] whitespace[18,19] ident[19,22] colon[22,23] whitespace[23,24] dimension[24,28|24,26|26,28]integer whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] delim[31,32] ident[32,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,49] colon[49,50] whitespace[50,51] function[51,55|51,54] ident[55,58] right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] ident[61,67] colon[67,68] whitespace[68,69] function[69,73|69,72] ident[73,76] right-parenthesis[76,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] delim[80,81] ident[81,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,115] colon[115,116] whitespace[116,117] function[117,121|117,120] ident[121,124] right-parenthesis[124,125] semicolon[125,126] whitespace[126,127] ident[127,142] colon[142,143] whitespace[143,144] function[144,148|144,147] ident[148,151] right-parenthesis[151,152] whitespace[152,153] right-curly-bracket[153,154] whitespace[154,155] delim[155,156] ident[156,157] whitespace[157,158] left-curly-bracket[158,159] whitespace[159,160] ident[160,182] colon[182,183] whitespace[183,184] function[184,188|184,187] ident[188,191] right-parenthesis[191,192] semicolon[192,193] whitespace[193,194] ident[194,212] colon[212,213] whitespace[213,214] function[214,218|214,217] ident[218,221] right-parenthesis[221,222] whitespace[222,223] right-curly-bracket[223,224] whitespace[224,225] delim[225,226] ident[226,227] whitespace[227,228] left-curly-bracket[228,229] whitespace[229,230] ident[230,255] colon[255,256] whitespace[256,257] function[257,261|257,260] ident[261,264] right-parenthesis[264,265] semicolon[265,266] whitespace[266,267] ident[267,277] colon[277,278] whitespace[278,279] function[279,283|279,282] ident[283,286] right-parenthesis[286,287] whitespace[287,288] right-curly-bracket[288,289] whitespace[289,290] delim[290,291] ident[291,292] whitespace[292,293] left-curly-bracket[293,294] whitespace[294,295] ident[295,301] colon[301,302] whitespace[302,303] function[303,307|303,306] ident[307,310] right-parenthesis[310,311] semicolon[311,312] whitespace[312,313] ident[313,326] colon[326,327] whitespace[327,328] function[328,332|328,331] ident[332,335] right-parenthesis[335,336] whitespace[336,337] right-curly-bracket[337,338] whitespace[338,339] delim[339,340] ident[340,341] whitespace[341,342] left-curly-bracket[342,343] whitespace[343,344] ident[344,356] colon[356,357] whitespace[357,358] ident[358,369] semicolon[369,370] whitespace[370,371] ident[371,389] colon[389,390] whitespace[390,391] function[391,395|391,394] ident[395,398] right-parenthesis[398,399] semicolon[399,400] whitespace[400,401] ident[401,427] colon[427,428] whitespace[428,429] function[429,433|429,432] ident[433,436] right-parenthesis[436,437] whitespace[437,438] right-curly-bracket[438,439] whitespace[439,440] delim[440,441] ident[441,442] whitespace[442,443] left-curly-bracket[443,444] whitespace[444,445] ident[445,467] colon[467,468] whitespace[468,469] dimension[469,473|469,471|471,473]integer semicolon[473,474] whitespace[474,475] ident[475,485] colon[485,486] whitespace[486,487] dimension[487,491|487,489|489,491]integer semicolon[491,492] whitespace[492,493] ident[493,516] colon[516,517] whitespace[517,518] dimension[518,522|518,520|520,522]integer semicolon[522,523] whitespace[523,524] ident[524,549] colon[549,550] whitespace[550,551] dimension[551,555|551,553|553,555]integer semicolon[555,556] whitespace[556,557] ident[557,583] colon[583,584] whitespace[584,585] dimension[585,589|585,587|587,589]integer whitespace[589,590] right-curly-bracket[590,591] whitespace[591,592] delim[592,593] ident[593,594] whitespace[594,595] left-curly-bracket[595,596] whitespace[596,597] ident[597,609] colon[609,610] whitespace[610,611] ident[611,616] semicolon[616,617] whitespace[617,618] ident[618,624] colon[624,625] whitespace[625,626] ident[626,631] whitespace[631,632] dimension[632,636|632,634|634,636]integer whitespace[636,637] right-curly-bracket[637,638] whitespace[638,639] end=639
```

## parses: tree

```
Stylesheet[0,639]
  rules[0]: QualifiedRule[0,30] block[6,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,5] value="root"
    prelude[2]: Whitespace[5,6] value=" "
    declarations[0]: Declaration[8,17] name="--a" name[8,11] value[13,17]
      value: Dimension[13,17] name="px" value=10 integer name[15,17] value[13,15]
    declarations[1]: Declaration[19,29] name="--b" name[19,22] value[24,28]
      value: Dimension[24,28] name="px" value=20 integer name[26,28] value[24,26]
  rules[1]: QualifiedRule[31,79] block[34,79]
    prelude[0]: Delim[31,32] value="."
    prelude[1]: Ident[32,33] value="a"
    prelude[2]: Whitespace[33,34] value=" "
    declarations[0]: Declaration[36,59] name="border-radius" name[36,49] value[51,59]
      value: Function[51,59] name="var" name[51,54]
        value: Ident[55,58] value="--a"
    declarations[1]: Declaration[61,78] name="corner" name[61,67] value[69,77]
      value: Function[69,77] name="var" name[69,72]
        value: Ident[73,76] value="--b"
  rules[2]: QualifiedRule[80,154] block[83,154]
    prelude[0]: Delim[80,81] value="."
    prelude[1]: Ident[81,82] value="b"
    prelude[2]: Whitespace[82,83] value=" "
    declarations[0]: Declaration[85,125] name="-webkit-border-top-left-radius" name[85,115] value[117,125]
      value: Function[117,125] name="var" name[117,120]
        value: Ident[121,124] value="--a"
    declarations[1]: Declaration[127,153] name="corner-top-left" name[127,142] value[144,152]
      value: Function[144,152] name="var" name[144,147]
        value: Ident[148,151] value="--b"
  rules[3]: QualifiedRule[155,224] block[158,224]
    prelude[0]: Delim[155,156] value="."
    prelude[1]: Ident[156,157] value="c"
    prelude[2]: Whitespace[157,158] value=" "
    declarations[0]: Declaration[160,192] name="border-top-left-radius" name[160,182] value[184,192]
      value: Function[184,192] name="var" name[184,187]
        value: Ident[188,191] value="--a"
    declarations[1]: Declaration[194,223] name="corner-block-start" name[194,212] value[214,222]
      value: Function[214,222] name="var" name[214,217]
        value: Ident[218,221] value="--b"
  rules[4]: QualifiedRule[225,289] block[228,289]
    prelude[0]: Delim[225,226] value="."
    prelude[1]: Ident[226,227] value="d"
    prelude[2]: Whitespace[227,228] value=" "
    declarations[0]: Declaration[230,265] name="border-start-start-radius" name[230,255] value[257,265]
      value: Function[257,265] name="var" name[257,260]
        value: Ident[261,264] value="--a"
    declarations[1]: Declaration[267,288] name="corner-top" name[267,277] value[279,287]
      value: Function[279,287] name="var" name[279,282]
        value: Ident[283,286] value="--b"
  rules[5]: QualifiedRule[290,338] block[293,338]
    prelude[0]: Delim[290,291] value="."
    prelude[1]: Ident[291,292] value="e"
    prelude[2]: Whitespace[292,293] value=" "
    declarations[0]: Declaration[295,311] name="corner" name[295,301] value[303,311]
      value: Function[303,311] name="var" name[303,306]
        value: Ident[307,310] value="--a"
    declarations[1]: Declaration[313,337] name="border-radius" name[313,326] value[328,336]
      value: Function[328,336] name="var" name[328,331]
        value: Ident[332,335] value="--b"
  rules[6]: QualifiedRule[339,439] block[342,439]
    prelude[0]: Delim[339,340] value="."
    prelude[1]: Ident[340,341] value="f"
    prelude[2]: Whitespace[341,342] value=" "
    declarations[0]: Declaration[344,369] name="writing-mode" name[344,356] value[358,369]
      value: Ident[358,369] value="vertical-rl"
    declarations[1]: Declaration[371,399] name="corner-block-start" name[371,389] value[391,399]
      value: Function[391,399] name="var" name[391,394]
        value: Ident[395,398] value="--a"
    declarations[2]: Declaration[401,438] name="border-bottom-right-radius" name[401,427] value[429,437]
      value: Function[429,437] name="var" name[429,432]
        value: Ident[433,436] value="--b"
  rules[7]: QualifiedRule[440,591] block[443,591]
    prelude[0]: Delim[440,441] value="."
    prelude[1]: Ident[441,442] value="g"
    prelude[2]: Whitespace[442,443] value=" "
    declarations[0]: Declaration[445,473] name="border-top-left-radius" name[445,467] value[469,473]
      value: Dimension[469,473] name="px" value=10 integer name[471,473] value[469,471]
    declarations[1]: Declaration[475,491] name="corner-top" name[475,485] value[487,491]
      value: Dimension[487,491] name="px" value=20 integer name[489,491] value[487,489]
    declarations[2]: Declaration[493,522] name="border-top-right-radius" name[493,516] value[518,522]
      value: Dimension[518,522] name="px" value=10 integer name[520,522] value[518,520]
    declarations[3]: Declaration[524,555] name="border-bottom-left-radius" name[524,549] value[551,555]
      value: Dimension[551,555] name="px" value=10 integer name[553,555] value[551,553]
    declarations[4]: Declaration[557,590] name="border-bottom-right-radius" name[557,583] value[585,589]
      value: Dimension[585,589] name="px" value=10 integer name[587,589] value[585,587]
  rules[8]: QualifiedRule[592,638] block[595,638]
    prelude[0]: Delim[592,593] value="."
    prelude[1]: Ident[593,594] value="h"
    prelude[2]: Whitespace[594,595] value=" "
    declarations[0]: Declaration[597,616] name="corner-shape" name[597,609] value[611,616]
      value: Ident[611,616] value="bevel"
    declarations[1]: Declaration[618,637] name="corner" name[618,624] value[626,636]
      value[0]: Ident[626,631] value="round"
      value[1]: Whitespace[631,632] value=" "
      value[2]: Dimension[632,636] name="px" value=20 integer name[634,636] value[632,634]
```

## prints {"mode":"beautify"}: code

```
:root {
  --a: 10px;
  --b: 20px;
}
.a {
  border-radius: var(--a);
  corner: var(--b);
}
.b {
  -webkit-border-top-left-radius: var(--a);
  corner-top-left: var(--b);
}
.c {
  border-top-left-radius: var(--a);
  corner-block-start: var(--b);
}
.d {
  border-start-start-radius: var(--a);
  corner-top: var(--b);
}
.e {
  corner: var(--a);
  border-radius: var(--b);
}
.f {
  writing-mode: vertical-rl;
  corner-block-start: var(--a);
  border-bottom-right-radius: var(--b);
}
.g {
  border-top-left-radius: 10px;
  corner-top: 20px;
  border-top-right-radius: 10px;
  border-bottom-left-radius: 10px;
  border-bottom-right-radius: 10px;
}
.h {
  corner-shape: bevel;
  corner: round 20px;
}

```

## prints {"mode":"minify"}: code

```
:root{--a:10px;--b:20px}.a{border-radius:var(--a);corner:var(--b)}.b{-webkit-border-top-left-radius:var(--a);corner-top-left:var(--b)}.c{border-top-left-radius:var(--a);corner-block-start:var(--b)}.d{border-start-start-radius:var(--a);corner-top:var(--b)}.e{corner:var(--a);border-radius:var(--b)}.f{writing-mode:vertical-rl;corner-block-start:var(--a);border-bottom-right-radius:var(--b)}.g{border-top-left-radius:10px;corner-top:20px;border-top-right-radius:10px;border-bottom-left-radius:10px;border-bottom-right-radius:10px}.h{corner-shape:bevel;corner:round 20px}
```

## prints {"mode":"copy"}: code

```
:root { --a: 10px; --b: 20px }
.a { border-radius: var(--a); corner: var(--b) }
.b { -webkit-border-top-left-radius: var(--a); corner-top-left: var(--b) }
.c { border-top-left-radius: var(--a); corner-block-start: var(--b) }
.d { border-start-start-radius: var(--a); corner-top: var(--b) }
.e { corner: var(--a); border-radius: var(--b) }
.f { writing-mode: vertical-rl; corner-block-start: var(--a); border-bottom-right-radius: var(--b) }
.g { border-top-left-radius: 10px; corner-top: 20px; border-top-right-radius: 10px; border-bottom-left-radius: 10px; border-bottom-right-radius: 10px }
.h { corner-shape: bevel; corner: round 20px }

```
