## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] colon[5,6] ident[6,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] ident[19,24] colon[24,25] whitespace[25,26] ident[26,29] semicolon[29,30] whitespace[30,31] delim[31,32] ident[32,33] whitespace[33,34] delim[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,41] colon[41,42] whitespace[42,43] number[43,44]integer semicolon[44,45] whitespace[45,46] right-curly-bracket[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] delim[50,51] ident[51,52] comma[52,53] whitespace[53,54] delim[54,55] ident[55,56] colon[56,57] ident[57,67] whitespace[67,68] left-curly-bracket[68,69] whitespace[69,70] delim[70,71] ident[71,72] whitespace[72,73] left-curly-bracket[73,74] whitespace[74,75] ident[75,78] colon[78,79] whitespace[79,80] number[80,81]integer semicolon[81,82] whitespace[82,83] right-curly-bracket[83,84] whitespace[84,85] delim[85,86] ident[86,87] whitespace[87,88] left-curly-bracket[88,89] whitespace[89,90] ident[90,94] colon[94,95] whitespace[95,96] number[96,97]integer semicolon[97,98] whitespace[98,99] delim[99,100] ident[100,101] whitespace[101,102] delim[102,103] whitespace[103,104] left-curly-bracket[104,105] whitespace[105,106] ident[106,111] colon[111,112] whitespace[112,113] number[113,114]integer semicolon[114,115] whitespace[115,116] right-curly-bracket[116,117] whitespace[117,118] right-curly-bracket[118,119] whitespace[119,120] right-curly-bracket[120,121] whitespace[121,122] delim[122,123] ident[123,124] whitespace[124,125] left-curly-bracket[125,126] whitespace[126,127] delim[127,128] colon[128,129] ident[129,139] whitespace[139,140] left-curly-bracket[140,141] whitespace[141,142] delim[142,143] ident[143,144] whitespace[144,145] delim[145,146] whitespace[146,147] left-curly-bracket[147,148] whitespace[148,149] ident[149,152] colon[152,153] whitespace[153,154] number[154,155]integer semicolon[155,156] whitespace[156,157] right-curly-bracket[157,158] whitespace[158,159] right-curly-bracket[159,160] whitespace[160,161] right-curly-bracket[161,162] whitespace[162,163] delim[163,164] ident[164,165] colon[165,166] colon[166,167] ident[167,178] whitespace[178,179] left-curly-bracket[179,180] whitespace[180,181] delim[181,182] ident[182,183] whitespace[183,184] delim[184,185] whitespace[185,186] left-curly-bracket[186,187] whitespace[187,188] ident[188,191] colon[191,192] whitespace[192,193] number[193,194]integer semicolon[194,195] whitespace[195,196] right-curly-bracket[196,197] whitespace[197,198] right-curly-bracket[198,199] whitespace[199,200] delim[200,201] ident[201,202] colon[202,203] ident[203,213] colon[213,214] ident[214,219] whitespace[219,220] left-curly-bracket[220,221] whitespace[221,222] delim[222,223] ident[223,224] whitespace[224,225] delim[225,226] whitespace[226,227] left-curly-bracket[227,228] whitespace[228,229] ident[229,232] colon[232,233] whitespace[233,234] number[234,235]integer semicolon[235,236] whitespace[236,237] right-curly-bracket[237,238] whitespace[238,239] right-curly-bracket[239,240] whitespace[240,241] delim[241,242] ident[242,243] colon[243,244] ident[244,254] comma[254,255] whitespace[255,256] delim[256,257] ident[257,258] colon[258,259] ident[259,267] whitespace[267,268] left-curly-bracket[268,269] whitespace[269,270] delim[270,271] ident[271,272] whitespace[272,273] delim[273,274] whitespace[274,275] left-curly-bracket[275,276] whitespace[276,277] ident[277,280] colon[280,281] whitespace[281,282] number[282,283]integer semicolon[283,284] whitespace[284,285] right-curly-bracket[285,286] whitespace[286,287] right-curly-bracket[287,288] whitespace[288,289] end=289
```

## parses: tree

```
Stylesheet[0,289]
  rules[0]: QualifiedRule[0,49] block[17,49]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Colon[5,6] value=":"
    prelude[6]: Ident[6,16] value="fullscreen"
    prelude[7]: Whitespace[16,17] value=" "
    declarations: Declaration[19,29] name="color" name[19,24] value[26,29]
      value: Ident[26,29] value="red"
    rules: QualifiedRule[31,47] block[36,47]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="c"
      prelude[2]: Whitespace[33,34] value=" "
      prelude[3]: Delim[34,35] value="&"
      prelude[4]: Whitespace[35,36] value=" "
      declarations: Declaration[38,44] name="top" name[38,41] value[43,44]
        value: Number[43,44] value=0 integer value[43,44]
  rules[1]: QualifiedRule[50,121] block[68,121]
    prelude[0]: Delim[50,51] value="."
    prelude[1]: Ident[51,52] value="d"
    prelude[2]: Comma[52,53] value=","
    prelude[3]: Whitespace[53,54] value=" "
    prelude[4]: Delim[54,55] value="."
    prelude[5]: Ident[55,56] value="e"
    prelude[6]: Colon[56,57] value=":"
    prelude[7]: Ident[57,67] value="fullscreen"
    prelude[8]: Whitespace[67,68] value=" "
    rules[0]: QualifiedRule[70,84] block[73,84]
      prelude[0]: Delim[70,71] value="."
      prelude[1]: Ident[71,72] value="f"
      prelude[2]: Whitespace[72,73] value=" "
      declarations: Declaration[75,81] name="top" name[75,78] value[80,81]
        value: Number[80,81] value=0 integer value[80,81]
    rules[1]: QualifiedRule[85,119] block[88,119]
      prelude[0]: Delim[85,86] value="."
      prelude[1]: Ident[86,87] value="g"
      prelude[2]: Whitespace[87,88] value=" "
      declarations: Declaration[90,97] name="left" name[90,94] value[96,97]
        value: Number[96,97] value=0 integer value[96,97]
      rules: QualifiedRule[99,117] block[104,117]
        prelude[0]: Delim[99,100] value="."
        prelude[1]: Ident[100,101] value="h"
        prelude[2]: Whitespace[101,102] value=" "
        prelude[3]: Delim[102,103] value="&"
        prelude[4]: Whitespace[103,104] value=" "
        declarations: Declaration[106,114] name="right" name[106,111] value[113,114]
          value: Number[113,114] value=0 integer value[113,114]
  rules[2]: QualifiedRule[122,162] block[125,162]
    prelude[0]: Delim[122,123] value="."
    prelude[1]: Ident[123,124] value="i"
    prelude[2]: Whitespace[124,125] value=" "
    rules: QualifiedRule[127,160] block[140,160]
      prelude[0]: Delim[127,128] value="&"
      prelude[1]: Colon[128,129] value=":"
      prelude[2]: Ident[129,139] value="fullscreen"
      prelude[3]: Whitespace[139,140] value=" "
      rules: QualifiedRule[142,158] block[147,158]
        prelude[0]: Delim[142,143] value="."
        prelude[1]: Ident[143,144] value="j"
        prelude[2]: Whitespace[144,145] value=" "
        prelude[3]: Delim[145,146] value="&"
        prelude[4]: Whitespace[146,147] value=" "
        declarations: Declaration[149,155] name="top" name[149,152] value[154,155]
          value: Number[154,155] value=0 integer value[154,155]
  rules[3]: QualifiedRule[163,199] block[179,199]
    prelude[0]: Delim[163,164] value="."
    prelude[1]: Ident[164,165] value="k"
    prelude[2]: Colon[165,166] value=":"
    prelude[3]: Colon[166,167] value=":"
    prelude[4]: Ident[167,178] value="placeholder"
    prelude[5]: Whitespace[178,179] value=" "
    rules: QualifiedRule[181,197] block[186,197]
      prelude[0]: Delim[181,182] value="."
      prelude[1]: Ident[182,183] value="l"
      prelude[2]: Whitespace[183,184] value=" "
      prelude[3]: Delim[184,185] value="&"
      prelude[4]: Whitespace[185,186] value=" "
      declarations: Declaration[188,194] name="top" name[188,191] value[193,194]
        value: Number[193,194] value=0 integer value[193,194]
  rules[4]: QualifiedRule[200,240] block[220,240]
    prelude[0]: Delim[200,201] value="."
    prelude[1]: Ident[201,202] value="m"
    prelude[2]: Colon[202,203] value=":"
    prelude[3]: Ident[203,213] value="fullscreen"
    prelude[4]: Colon[213,214] value=":"
    prelude[5]: Ident[214,219] value="hover"
    prelude[6]: Whitespace[219,220] value=" "
    rules: QualifiedRule[222,238] block[227,238]
      prelude[0]: Delim[222,223] value="."
      prelude[1]: Ident[223,224] value="n"
      prelude[2]: Whitespace[224,225] value=" "
      prelude[3]: Delim[225,226] value="&"
      prelude[4]: Whitespace[226,227] value=" "
      declarations: Declaration[229,235] name="top" name[229,232] value[234,235]
        value: Number[234,235] value=0 integer value[234,235]
  rules[5]: QualifiedRule[241,288] block[268,288]
    prelude[0]: Delim[241,242] value="."
    prelude[1]: Ident[242,243] value="o"
    prelude[2]: Colon[243,244] value=":"
    prelude[3]: Ident[244,254] value="fullscreen"
    prelude[4]: Comma[254,255] value=","
    prelude[5]: Whitespace[255,256] value=" "
    prelude[6]: Delim[256,257] value="."
    prelude[7]: Ident[257,258] value="p"
    prelude[8]: Colon[258,259] value=":"
    prelude[9]: Ident[259,267] value="any-link"
    prelude[10]: Whitespace[267,268] value=" "
    rules: QualifiedRule[270,286] block[275,286]
      prelude[0]: Delim[270,271] value="."
      prelude[1]: Ident[271,272] value="q"
      prelude[2]: Whitespace[272,273] value=" "
      prelude[3]: Delim[273,274] value="&"
      prelude[4]: Whitespace[274,275] value=" "
      declarations: Declaration[277,283] name="top" name[277,280] value[282,283]
        value: Number[282,283] value=0 integer value[282,283]
```

## prints {"mode":"beautify"}: code

```
.a .b:fullscreen {
  color: red;
  .c & {
    top: 0;
  }
}
.d,
.e:fullscreen {
  .f {
    top: 0;
  }
  .g {
    left: 0;
    .h & {
      right: 0;
    }
  }
}
.i {
  &:fullscreen {
    .j & {
      top: 0;
    }
  }
}
.k::placeholder {
  .l & {
    top: 0;
  }
}
.m:fullscreen:hover {
  .n & {
    top: 0;
  }
}
.o:fullscreen,
.p:any-link {
  .q & {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a .b:fullscreen{color:red;.c &{top:0}}.d,.e:fullscreen{.f{top:0}.g{left:0;.h &{right:0}}}.i{&:fullscreen{.j &{top:0}}}.k::placeholder{.l &{top:0}}.m:fullscreen:hover{.n &{top:0}}.o:fullscreen,.p:any-link{.q &{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["safari 16"]}}: code

```
.a .b:-webkit-full-screen{color:red}.a .b:fullscreen{color:red}.c :is(.a .b:-webkit-full-screen){top:0}.c :is(.a .b:fullscreen){top:0}:is(.d,.e:-webkit-full-screen) .f{top:0}:is(.d,.e:fullscreen) .f{top:0}:is(.d,.e:-webkit-full-screen) .g{left:0}:is(.d,.e:fullscreen) .g{left:0}.h :is(:is(.d,.e:-webkit-full-screen) .g){right:0}.h :is(:is(.d,.e:fullscreen) .g){right:0}.j .i:-webkit-full-screen{top:0}.j .i:fullscreen{top:0}.l :is(.k::placeholder){top:0}.n .m:-webkit-full-screen:hover{top:0}.n .m:fullscreen:hover{top:0}.q :is(.o:-webkit-full-screen,.p:any-link){top:0}.q :is(.o:fullscreen,.p:any-link){top:0}
```

## prints {"mode":"minify","environment":{"browsers":["safari 16","firefox 60","chrome 100"]}}: code

```
.a .b:-webkit-full-screen{color:red;.c &{top:0}}.a .b:-moz-full-screen{color:red;.c &{top:0}}.a .b:fullscreen{color:red;.c &{top:0}}.e:-webkit-full-screen{.f{top:0}.g{left:0;.h &{right:0}}}.e:-moz-full-screen{.f{top:0}.g{left:0;.h &{right:0}}}.d,.e:fullscreen{.f{top:0}.g{left:0;.h &{right:0}}}.i{&:-webkit-full-screen{.j &{top:0}}&:-moz-full-screen{.j &{top:0}}&:fullscreen{.j &{top:0}}}.k::placeholder{.l &{top:0}}.m:-webkit-full-screen:hover{.n &{top:0}}.m:-moz-full-screen:hover{.n &{top:0}}.m:fullscreen:hover{.n &{top:0}}.o:-webkit-full-screen{.q &{top:0}}.o:-moz-full-screen{.q &{top:0}}.o:fullscreen,.p:any-link{.q &{top:0}}
```

## prints {"mode":"copy"}: code

```
.a .b:fullscreen { color: red; .c & { top: 0; } }
.d, .e:fullscreen { .f { top: 0; } .g { left: 0; .h & { right: 0; } } }
.i { &:fullscreen { .j & { top: 0; } } }
.k::placeholder { .l & { top: 0; } }
.m:fullscreen:hover { .n & { top: 0; } }
.o:fullscreen, .p:any-link { .q & { top: 0; } }

```
