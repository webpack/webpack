## tokenizes: tokens

```
delim[0,1] ident[1,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] ident[8,11] colon[11,12] whitespace[12,13] number[13,14]integer semicolon[14,15] whitespace[15,16] delim[16,17] colon[17,18] ident[18,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] delim[38,39] ident[39,40] whitespace[40,41] delim[41,42] whitespace[42,43] left-curly-bracket[43,44] whitespace[44,45] ident[45,48] colon[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] whitespace[58,59] delim[59,60] ident[60,64] comma[64,65] whitespace[65,66] delim[66,67] ident[67,68] whitespace[68,69] left-curly-bracket[69,70] whitespace[70,71] delim[71,72] ident[72,73] whitespace[73,74] left-curly-bracket[74,75] whitespace[75,76] ident[76,79] colon[79,80] whitespace[80,81] number[81,82]integer semicolon[82,83] whitespace[83,84] right-curly-bracket[84,85] whitespace[85,86] right-curly-bracket[86,87] whitespace[87,88] delim[88,89] ident[89,90] whitespace[90,91] left-curly-bracket[91,92] whitespace[92,93] delim[93,94] ident[94,98] whitespace[98,99] delim[99,100] whitespace[100,101] left-curly-bracket[101,102] whitespace[102,103] ident[103,106] colon[106,107] whitespace[107,108] number[108,109]integer semicolon[109,110] whitespace[110,111] right-curly-bracket[111,112] whitespace[112,113] hash[113,118|114,118]# comma[118,119] whitespace[119,120] delim[120,121] ident[121,122] whitespace[122,123] left-curly-bracket[123,124] whitespace[124,125] delim[125,126] ident[126,127] whitespace[127,128] delim[128,129] whitespace[129,130] left-curly-bracket[130,131] whitespace[131,132] ident[132,135] colon[135,136] whitespace[136,137] dimension[137,140|137,138|138,140]integer semicolon[140,141] whitespace[141,142] right-curly-bracket[142,143] whitespace[143,144] right-curly-bracket[144,145] whitespace[145,146] colon[146,147] function[147,151|147,150] delim[151,152] ident[152,156] right-parenthesis[156,157] whitespace[157,158] left-curly-bracket[158,159] whitespace[159,160] ident[160,164] colon[164,165] whitespace[165,166] number[166,167]integer semicolon[167,168] whitespace[168,169] right-curly-bracket[169,170] whitespace[170,171] right-curly-bracket[171,172] whitespace[172,173] at-keyword[173,179|174,179] whitespace[179,180] ident[180,185] whitespace[185,186] left-curly-bracket[186,187] whitespace[187,188] delim[188,189] ident[189,193] whitespace[193,194] left-curly-bracket[194,195] whitespace[195,196] delim[196,197] ident[197,198] whitespace[198,199] left-curly-bracket[199,200] whitespace[200,201] ident[201,204] colon[204,205] whitespace[205,206] number[206,207]integer semicolon[207,208] whitespace[208,209] right-curly-bracket[209,210] whitespace[210,211] right-curly-bracket[211,212] whitespace[212,213] right-curly-bracket[213,214] whitespace[214,215] end=215
```

## parses: tree

```
Stylesheet[0,215]
  rules[0]: QualifiedRule[0,58] block[6,58]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="gone"
    prelude[2]: Whitespace[5,6] value=" "
    declarations: Declaration[8,14] name="top" name[8,11] value[13,14]
      value: Number[13,14] value=0 integer value[13,14]
    rules[0]: QualifiedRule[16,37] block[24,37]
      prelude[0]: Delim[16,17] value="&"
      prelude[1]: Colon[17,18] value=":"
      prelude[2]: Ident[18,23] value="hover"
      prelude[3]: Whitespace[23,24] value=" "
      declarations: Declaration[26,34] name="top" name[26,29] value[31,34]
        value: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
    rules[1]: QualifiedRule[38,56] block[43,56]
      prelude[0]: Delim[38,39] value="."
      prelude[1]: Ident[39,40] value="b"
      prelude[2]: Whitespace[40,41] value=" "
      prelude[3]: Delim[41,42] value="&"
      prelude[4]: Whitespace[42,43] value=" "
      declarations: Declaration[45,53] name="top" name[45,48] value[50,53]
        value: Dimension[50,53] name="px" value=2 integer name[51,53] value[50,51]
  rules[1]: QualifiedRule[59,87] block[69,87]
    prelude[0]: Delim[59,60] value="."
    prelude[1]: Ident[60,64] value="gone"
    prelude[2]: Comma[64,65] value=","
    prelude[3]: Whitespace[65,66] value=" "
    prelude[4]: Delim[66,67] value="."
    prelude[5]: Ident[67,68] value="c"
    prelude[6]: Whitespace[68,69] value=" "
    rules: QualifiedRule[71,85] block[74,85]
      prelude[0]: Delim[71,72] value="."
      prelude[1]: Ident[72,73] value="d"
      prelude[2]: Whitespace[73,74] value=" "
      declarations: Declaration[76,82] name="top" name[76,79] value[81,82]
        value: Number[81,82] value=0 integer value[81,82]
  rules[2]: QualifiedRule[88,172] block[91,172]
    prelude[0]: Delim[88,89] value="."
    prelude[1]: Ident[89,90] value="e"
    prelude[2]: Whitespace[90,91] value=" "
    rules[0]: QualifiedRule[93,112] block[101,112]
      prelude[0]: Delim[93,94] value="."
      prelude[1]: Ident[94,98] value="gone"
      prelude[2]: Whitespace[98,99] value=" "
      prelude[3]: Delim[99,100] value="&"
      prelude[4]: Whitespace[100,101] value=" "
      declarations: Declaration[103,109] name="top" name[103,106] value[108,109]
        value: Number[108,109] value=0 integer value[108,109]
    rules[1]: QualifiedRule[113,145] block[123,145]
      prelude[0]: Hash[113,118] value="gone" id name[114,118]
      prelude[1]: Comma[118,119] value=","
      prelude[2]: Whitespace[119,120] value=" "
      prelude[3]: Delim[120,121] value="."
      prelude[4]: Ident[121,122] value="f"
      prelude[5]: Whitespace[122,123] value=" "
      rules: QualifiedRule[125,143] block[130,143]
        prelude[0]: Delim[125,126] value="."
        prelude[1]: Ident[126,127] value="g"
        prelude[2]: Whitespace[127,128] value=" "
        prelude[3]: Delim[128,129] value="&"
        prelude[4]: Whitespace[129,130] value=" "
        declarations: Declaration[132,140] name="top" name[132,135] value[137,140]
          value: Dimension[137,140] name="px" value=1 integer name[138,140] value[137,138]
    rules[2]: QualifiedRule[146,170] block[158,170]
      prelude[0]: Colon[146,147] value=":"
      prelude[1]: Function[147,157] name="not" name[147,150]
        value[0]: Delim[151,152] value="."
        value[1]: Ident[152,156] value="gone"
      prelude[2]: Whitespace[157,158] value=" "
      declarations: Declaration[160,167] name="left" name[160,164] value[166,167]
        value: Number[166,167] value=0 integer value[166,167]
  rules[3]: AtRule[173,214] name="media" name[174,179] block[186,214]
    prelude[0]: Whitespace[179,180] value=" "
    prelude[1]: Ident[180,185] value="print"
    prelude[2]: Whitespace[185,186] value=" "
    rules: QualifiedRule[188,212] block[194,212]
      prelude[0]: Delim[188,189] value="."
      prelude[1]: Ident[189,193] value="gone"
      prelude[2]: Whitespace[193,194] value=" "
      rules: QualifiedRule[196,210] block[199,210]
        prelude[0]: Delim[196,197] value="."
        prelude[1]: Ident[197,198] value="b"
        prelude[2]: Whitespace[198,199] value=" "
        declarations: Declaration[201,207] name="top" name[201,204] value[206,207]
          value: Number[206,207] value=0 integer value[206,207]
```

## prints {"mode":"beautify"}: code

```
.gone {
  top: 0;
  &:hover {
    top: 1px;
  }
  .b & {
    top: 2px;
  }
}
.gone,
.c {
  .d {
    top: 0;
  }
}
.e {
  .gone & {
    top: 0;
  }
  #gone,
  .f {
    .g & {
      top: 1px;
    }
  }
  :not(.gone) {
    left: 0;
  }
}
@media print {
  .gone {
    .b {
      top: 0;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.gone{top:0;&:hover{top:1px}.b &{top:2px}}.c,.gone{.d{top:0}}.e{.gone &{top:0}#gone,.f{.g &{top:1px}}:not(.gone){left:0}}@media print{.gone{.b{top:0}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]},"unusedSymbols":["gone"]}: code

```
.c .d{top:0}.g :is(.e .f){top:1px}.e :not(.gone){left:0}
```

## prints {"mode":"copy"}: code

```
.gone { top: 0; &:hover { top: 1px; } .b & { top: 2px; } }
.gone, .c { .d { top: 0; } }
.e { .gone & { top: 0; } #gone, .f { .g & { top: 1px; } } :not(.gone) { left: 0; } }
@media print { .gone { .b { top: 0; } } }

```
