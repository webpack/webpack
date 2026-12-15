## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] whitespace[19,20] ident[20,24] right-parenthesis[24,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,34] whitespace[34,35] left-parenthesis[35,36] ident[36,43] colon[43,44] whitespace[44,45] ident[45,56] right-parenthesis[56,57] right-parenthesis[57,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] ident[61,62] whitespace[62,63] left-curly-bracket[63,64] whitespace[64,65] ident[65,68] colon[68,69] whitespace[69,70] number[70,71]integer whitespace[71,72] right-curly-bracket[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,76] at-keyword[76,85|77,85] whitespace[85,86] ident[86,89] whitespace[89,90] left-parenthesis[90,91] ident[91,98] colon[98,99] whitespace[99,100] ident[100,104] right-parenthesis[104,105] whitespace[105,106] left-curly-bracket[106,107] whitespace[107,108] ident[108,109] whitespace[109,110] left-curly-bracket[110,111] whitespace[111,112] ident[112,115] colon[115,116] whitespace[116,117] number[117,118]integer whitespace[118,119] right-curly-bracket[119,120] whitespace[120,121] right-curly-bracket[121,122] whitespace[122,123] at-keyword[123,133|124,133] whitespace[133,134] left-parenthesis[134,135] ident[135,140] whitespace[140,141] delim[141,142] whitespace[142,143] dimension[143,146|143,144|144,146]integer right-parenthesis[146,147] whitespace[147,148] left-curly-bracket[148,149] whitespace[149,150] ident[150,151] whitespace[151,152] left-curly-bracket[152,153] whitespace[153,154] ident[154,157] colon[157,158] whitespace[158,159] number[159,160]integer whitespace[160,161] right-curly-bracket[161,162] whitespace[162,163] right-curly-bracket[163,164] whitespace[164,165] at-keyword[165,175|166,175] whitespace[175,176] ident[176,180] whitespace[180,181] left-parenthesis[181,182] ident[182,187] whitespace[187,188] delim[188,189] whitespace[189,190] dimension[190,193|190,191|191,193]integer right-parenthesis[193,194] whitespace[194,195] left-curly-bracket[195,196] whitespace[196,197] ident[197,198] whitespace[198,199] left-curly-bracket[199,200] whitespace[200,201] ident[201,204] colon[204,205] whitespace[205,206] number[206,207]integer whitespace[207,208] right-curly-bracket[208,209] whitespace[209,210] right-curly-bracket[210,211] whitespace[211,212] at-keyword[212,218|213,218] whitespace[218,219] left-parenthesis[219,220] ident[220,229] colon[229,230] whitespace[230,231] dimension[231,234|231,232|232,234]integer right-parenthesis[234,235] whitespace[235,236] left-curly-bracket[236,237] whitespace[237,238] ident[238,239] whitespace[239,240] left-curly-bracket[240,241] whitespace[241,242] ident[242,245] colon[245,246] whitespace[246,247] number[247,248]integer whitespace[248,249] right-curly-bracket[249,250] whitespace[250,251] right-curly-bracket[251,252] whitespace[252,253] delim[253,254] ident[254,255] whitespace[255,256] left-curly-bracket[256,257] whitespace[257,258] at-keyword[258,267|259,267] whitespace[267,268] left-parenthesis[268,269] ident[269,276] colon[276,277] whitespace[277,278] ident[278,282] right-parenthesis[282,283] whitespace[283,284] left-curly-bracket[284,285] whitespace[285,286] ident[286,289] colon[289,290] whitespace[290,291] number[291,292]integer whitespace[292,293] right-curly-bracket[293,294] whitespace[294,295] right-curly-bracket[295,296] whitespace[296,297] end=297
```

## parses: tree

```
Stylesheet[0,297]
  rules[0]: AtRule[0,75] name="supports" name[1,9] block[59,75]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Whitespace[19,20] value=" "
      value[3]: Ident[20,24] value="grid"
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: SimpleBlock[30,58] value="("
      value[0]: Ident[31,34] value="not"
      value[1]: Whitespace[34,35] value=" "
      value[2]: SimpleBlock[35,57] value="("
        value[0]: Ident[36,43] value="display"
        value[1]: Colon[43,44] value=":"
        value[2]: Whitespace[44,45] value=" "
        value[3]: Ident[45,56] value="inline-grid"
    prelude[6]: Whitespace[58,59] value=" "
    rules: QualifiedRule[61,73] block[63,73]
      prelude[0]: Ident[61,62] value="a"
      prelude[1]: Whitespace[62,63] value=" "
      declarations: Declaration[65,72] name="top" name[65,68] value[70,71]
        value: Number[70,71] value=0 integer value[70,71]
  rules[1]: AtRule[76,122] name="supports" name[77,85] block[106,122]
    prelude[0]: Whitespace[85,86] value=" "
    prelude[1]: Ident[86,89] value="not"
    prelude[2]: Whitespace[89,90] value=" "
    prelude[3]: SimpleBlock[90,105] value="("
      value[0]: Ident[91,98] value="display"
      value[1]: Colon[98,99] value=":"
      value[2]: Whitespace[99,100] value=" "
      value[3]: Ident[100,104] value="grid"
    prelude[4]: Whitespace[105,106] value=" "
    rules: QualifiedRule[108,120] block[110,120]
      prelude[0]: Ident[108,109] value="b"
      prelude[1]: Whitespace[109,110] value=" "
      declarations: Declaration[112,119] name="top" name[112,115] value[117,118]
        value: Number[117,118] value=0 integer value[117,118]
  rules[2]: AtRule[123,164] name="container" name[124,133] block[148,164]
    prelude[0]: Whitespace[133,134] value=" "
    prelude[1]: SimpleBlock[134,147] value="("
      value[0]: Ident[135,140] value="width"
      value[1]: Whitespace[140,141] value=" "
      value[2]: Delim[141,142] value=">"
      value[3]: Whitespace[142,143] value=" "
      value[4]: Dimension[143,146] name="px" value=1 integer name[144,146] value[143,144]
    prelude[2]: Whitespace[147,148] value=" "
    rules: QualifiedRule[150,162] block[152,162]
      prelude[0]: Ident[150,151] value="c"
      prelude[1]: Whitespace[151,152] value=" "
      declarations: Declaration[154,161] name="top" name[154,157] value[159,160]
        value: Number[159,160] value=0 integer value[159,160]
  rules[3]: AtRule[165,211] name="container" name[166,175] block[195,211]
    prelude[0]: Whitespace[175,176] value=" "
    prelude[1]: Ident[176,180] value="card"
    prelude[2]: Whitespace[180,181] value=" "
    prelude[3]: SimpleBlock[181,194] value="("
      value[0]: Ident[182,187] value="width"
      value[1]: Whitespace[187,188] value=" "
      value[2]: Delim[188,189] value=">"
      value[3]: Whitespace[189,190] value=" "
      value[4]: Dimension[190,193] name="px" value=1 integer name[191,193] value[190,191]
    prelude[4]: Whitespace[194,195] value=" "
    rules: QualifiedRule[197,209] block[199,209]
      prelude[0]: Ident[197,198] value="d"
      prelude[1]: Whitespace[198,199] value=" "
      declarations: Declaration[201,208] name="top" name[201,204] value[206,207]
        value: Number[206,207] value=0 integer value[206,207]
  rules[4]: AtRule[212,252] name="media" name[213,218] block[236,252]
    prelude[0]: Whitespace[218,219] value=" "
    prelude[1]: SimpleBlock[219,235] value="("
      value[0]: Ident[220,229] value="min-width"
      value[1]: Colon[229,230] value=":"
      value[2]: Whitespace[230,231] value=" "
      value[3]: Dimension[231,234] name="px" value=1 integer name[232,234] value[231,232]
    prelude[2]: Whitespace[235,236] value=" "
    rules: QualifiedRule[238,250] block[240,250]
      prelude[0]: Ident[238,239] value="e"
      prelude[1]: Whitespace[239,240] value=" "
      declarations: Declaration[242,249] name="top" name[242,245] value[247,248]
        value: Number[247,248] value=0 integer value[247,248]
  rules[5]: QualifiedRule[253,296] block[256,296]
    prelude[0]: Delim[253,254] value="."
    prelude[1]: Ident[254,255] value="f"
    prelude[2]: Whitespace[255,256] value=" "
    rules: AtRule[258,294] name="supports" name[259,267] block[284,294]
      prelude[0]: Whitespace[267,268] value=" "
      prelude[1]: SimpleBlock[268,283] value="("
        value[0]: Ident[269,276] value="display"
        value[1]: Colon[276,277] value=":"
        value[2]: Whitespace[277,278] value=" "
        value[3]: Ident[278,282] value="grid"
      prelude[2]: Whitespace[283,284] value=" "
      declarations: Declaration[286,293] name="top" name[286,289] value[291,292]
        value: Number[291,292] value=0 integer value[291,292]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) and (not (display: inline-grid)) {
  a {
    top: 0;
  }
}
@supports not (display: grid) {
  b {
    top: 0;
  }
}
@container (width > 1px) {
  c {
    top: 0;
  }
}
@container card (width > 1px) {
  d {
    top: 0;
  }
}
@media (min-width: 1px) {
  e {
    top: 0;
  }
}
.f {
  @supports (display: grid) {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid) and (not (display:inline-grid)){a{top:0}}@supports not (display:grid){b{top:0}}@container(width>1px){c{top:0}}@container card (width>1px){d{top:0}}@media (width>=1px){e{top:0}}.f{@supports(display:grid){top:0}}
```

## prints {"mode":"copy"}: code

```
@supports (display: grid) and (not (display: inline-grid)) { a { top: 0 } }
@supports not (display: grid) { b { top: 0 } }
@container (width > 1px) { c { top: 0 } }
@container card (width > 1px) { d { top: 0 } }
@media (min-width: 1px) { e { top: 0 } }
.f { @supports (display: grid) { top: 0 } }

```
