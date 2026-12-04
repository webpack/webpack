## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,12] colon[12,13] whitespace[13,14] number[14,18]integer whitespace[18,19] right-curly-bracket[19,20] whitespace[20,21] delim[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,33] colon[33,34] whitespace[34,35] number[35,37]integer whitespace[37,38] delim[38,39] ident[39,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,51] delim[51,52] ident[52,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,56] ident[56,63] colon[63,64] whitespace[64,65] number[65,67]integer whitespace[67,68] right-curly-bracket[68,69] whitespace[69,70] delim[70,71] ident[71,72] whitespace[72,73] left-curly-bracket[73,74] whitespace[74,75] ident[75,82] colon[82,83] whitespace[83,84] ident[84,88] whitespace[88,89] right-curly-bracket[89,90] whitespace[90,91] delim[91,92] ident[92,93] whitespace[93,94] left-curly-bracket[94,95] whitespace[95,96] ident[96,103] colon[103,104] whitespace[104,105] number[105,106]integer whitespace[106,107] right-curly-bracket[107,108] whitespace[108,109] delim[109,110] ident[110,111] whitespace[111,112] left-curly-bracket[112,113] whitespace[113,114] ident[114,121] colon[121,122] whitespace[122,123] number[123,127]integer whitespace[127,128] right-curly-bracket[128,129] whitespace[129,130] at-keyword[130,139|131,139] whitespace[139,140] left-parenthesis[140,141] ident[141,148] colon[148,149] whitespace[149,150] number[150,151]integer right-parenthesis[151,152] whitespace[152,153] left-curly-bracket[153,154] whitespace[154,155] delim[155,156] ident[156,157] whitespace[157,158] left-curly-bracket[158,159] whitespace[159,160] ident[160,167] colon[167,168] whitespace[168,169] number[169,170]integer whitespace[170,171] right-curly-bracket[171,172] whitespace[172,173] right-curly-bracket[173,174] whitespace[174,175] delim[175,176] ident[176,177] whitespace[177,178] left-curly-bracket[178,179] whitespace[179,180] ident[180,187] colon[187,188] whitespace[188,189] number[189,193]integer semicolon[193,194] whitespace[194,195] ident[195,205] colon[205,206] whitespace[206,207] ident[207,214] whitespace[214,215] dimension[215,217|215,216|216,217]integer whitespace[217,218] right-curly-bracket[218,219] whitespace[219,220] at-keyword[220,229|221,229] whitespace[229,230] left-parenthesis[230,231] ident[231,238] colon[238,239] whitespace[239,240] number[240,241]integer right-parenthesis[241,242] whitespace[242,243] left-curly-bracket[243,244] whitespace[244,245] delim[245,246] ident[246,247] whitespace[247,248] left-curly-bracket[248,249] whitespace[249,250] ident[250,257] colon[257,258] whitespace[258,259] number[259,263]integer whitespace[263,264] right-curly-bracket[264,265] whitespace[265,266] right-curly-bracket[266,267] whitespace[267,268] delim[268,269] ident[269,270] whitespace[270,271] left-curly-bracket[271,272] whitespace[272,273] ident[273,280] colon[280,281] whitespace[281,282] number[282,286]integer whitespace[286,287] delim[287,288] ident[288,299] whitespace[299,300] right-curly-bracket[300,301] whitespace[301,302] end=302
```

## parses: tree

```
Stylesheet[0,302]
  rules[0]: QualifiedRule[0,20] block[3,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations: Declaration[5,19] name="z-index" name[5,12] value[14,18]
      value: Number[14,18] value=1000 integer value[14,18]
  rules[1]: QualifiedRule[21,50] block[24,50]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="b"
    prelude[2]: Whitespace[23,24] value=" "
    declarations: Declaration[26,49] name="z-index" important name[26,33] value[35,37]
      value: Number[35,37] value=10 integer value[35,37]
  rules[2]: QualifiedRule[51,69] block[54,69]
    prelude[0]: Delim[51,52] value="."
    prelude[1]: Ident[52,53] value="c"
    prelude[2]: Whitespace[53,54] value=" "
    declarations: Declaration[56,68] name="z-index" name[56,63] value[65,67]
      value: Number[65,67] value=-1 integer value[65,67]
  rules[3]: QualifiedRule[70,90] block[73,90]
    prelude[0]: Delim[70,71] value="."
    prelude[1]: Ident[71,72] value="d"
    prelude[2]: Whitespace[72,73] value=" "
    declarations: Declaration[75,89] name="z-index" name[75,82] value[84,88]
      value: Ident[84,88] value="auto"
  rules[4]: QualifiedRule[91,108] block[94,108]
    prelude[0]: Delim[91,92] value="."
    prelude[1]: Ident[92,93] value="e"
    prelude[2]: Whitespace[93,94] value=" "
    declarations: Declaration[96,107] name="z-index" name[96,103] value[105,106]
      value: Number[105,106] value=0 integer value[105,106]
  rules[5]: QualifiedRule[109,129] block[112,129]
    prelude[0]: Delim[109,110] value="."
    prelude[1]: Ident[110,111] value="f"
    prelude[2]: Whitespace[111,112] value=" "
    declarations: Declaration[114,128] name="z-index" name[114,121] value[123,127]
      value: Number[123,127] value=1000 integer value[123,127]
  rules[6]: AtRule[130,174] name="supports" name[131,139] block[153,174]
    prelude[0]: Whitespace[139,140] value=" "
    prelude[1]: SimpleBlock[140,152] value="("
      value[0]: Ident[141,148] value="z-index"
      value[1]: Colon[148,149] value=":"
      value[2]: Whitespace[149,150] value=" "
      value[3]: Number[150,151] value=5 integer value[150,151]
    prelude[2]: Whitespace[152,153] value=" "
    rules: QualifiedRule[155,172] block[158,172]
      prelude[0]: Delim[155,156] value="."
      prelude[1]: Ident[156,157] value="g"
      prelude[2]: Whitespace[157,158] value=" "
      declarations: Declaration[160,171] name="z-index" name[160,167] value[169,170]
        value: Number[169,170] value=5 integer value[169,170]
  rules[7]: QualifiedRule[175,219] block[178,219]
    prelude[0]: Delim[175,176] value="."
    prelude[1]: Ident[176,177] value="h"
    prelude[2]: Whitespace[177,178] value=" "
    declarations[0]: Declaration[180,193] name="z-index" name[180,187] value[189,193]
      value: Number[189,193] value=3000 integer value[189,193]
    declarations[1]: Declaration[195,218] name="transition" name[195,205] value[207,217]
      value[0]: Ident[207,214] value="opacity"
      value[1]: Whitespace[214,215] value=" "
      value[2]: Dimension[215,217] name="s" value=1 integer name[216,217] value[215,216]
  rules[8]: AtRule[220,267] name="supports" name[221,229] block[243,267]
    prelude[0]: Whitespace[229,230] value=" "
    prelude[1]: SimpleBlock[230,242] value="("
      value[0]: Ident[231,238] value="z-index"
      value[1]: Colon[238,239] value=":"
      value[2]: Whitespace[239,240] value=" "
      value[3]: Number[240,241] value=1 integer value[240,241]
    prelude[2]: Whitespace[242,243] value=" "
    rules: QualifiedRule[245,265] block[248,265]
      prelude[0]: Delim[245,246] value="."
      prelude[1]: Ident[246,247] value="i"
      prelude[2]: Whitespace[247,248] value=" "
      declarations: Declaration[250,264] name="z-index" name[250,257] value[259,263]
        value: Number[259,263] value=4000 integer value[259,263]
  rules[9]: QualifiedRule[268,301] block[271,301]
    prelude[0]: Delim[268,269] value="."
    prelude[1]: Ident[269,270] value="j"
    prelude[2]: Whitespace[270,271] value=" "
    declarations: Declaration[273,300] name="z-index" important name[273,280] value[282,286]
      value: Number[282,286] value=5000 integer value[282,286]
```

## prints {"mode":"minify"}: code

```
.a{z-index:1000}.b{z-index:10!important}.c{z-index:-1}.d{z-index:auto}.e{z-index:0}.f{z-index:1000}@supports(z-index:5){.g{z-index:5}}.h{z-index:3000;transition:opacity 1s}@supports(z-index:1){.i{z-index:4000}}.j{z-index:5000!important}
```

## prints {"mode":"minify","transforms":{"rebaseZIndex":true}}: code

```
.a{z-index:3}.b{z-index:2!important}.c{z-index:-1}.d{z-index:auto}.e{z-index:0}.f{z-index:3}@supports(z-index:5){.g{z-index:1}}.h{z-index:4;transition:opacity 1s}@supports(z-index:1){.i{z-index:5}}.j{z-index:6!important}
```

## prints {"print":"cssMinify","rebaseZIndex":true}: code

```
.a{z-index:3}.b{z-index:2!important}.c{z-index:-1}.d{z-index:auto}.e{z-index:0}.f{z-index:3}@supports(z-index:5){.g{z-index:1}}.h{z-index:4;transition:opacity 1s}@supports(z-index:1){.i{z-index:5}}.j{z-index:6!important}
── map
{"version":3,"file":"index.css","sources":["index.css"],"sourcesContent":[".a { z-index: 1000 }\n.b { z-index: 10 !important }\n.c { z-index: -1 }\n.d { z-index: auto }\n.e { z-index: 0 }\n.f { z-index: 1000 }\n@supports (z-index: 5) { .g { z-index: 5 } }\n.h { z-index: 3000; transition: opacity 1s }\n@supports (z-index: 1) { .i { z-index: 4000 } }\n.j { z-index: 5000 !\\69mportant }\n"],"names":[],"mappings":"AAAA,aACA,uBACA,cACA,gBACA,aACA,aACA,mCACA,mCACA,mCACA"}
```
