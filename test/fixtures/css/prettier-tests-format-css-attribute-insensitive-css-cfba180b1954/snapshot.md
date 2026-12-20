## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] ident[6,10] delim[10,11] string[11,18|12,17] whitespace[18,19] ident[19,20] right-square-bracket[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] ident[25,28] left-square-bracket[28,29] ident[29,32] delim[32,33] delim[33,34] string[34,42|35,41] whitespace[42,43] ident[43,44] right-square-bracket[44,45] left-square-bracket[45,46] ident[46,49] delim[49,50] delim[50,51] string[51,58|52,57] whitespace[58,59] ident[59,60] right-square-bracket[60,61] whitespace[61,62] left-curly-bracket[62,63] right-curly-bracket[63,64] whitespace[64,65] ident[65,72] colon[72,73] function[73,77|73,76] colon[77,78] function[78,82|78,81] left-square-bracket[82,83] ident[83,87] delim[87,88] string[88,95|89,94] whitespace[95,96] ident[96,97] right-square-bracket[97,98] comma[98,99] whitespace[99,100] left-square-bracket[100,101] ident[101,105] delim[105,106] string[106,116|107,115] whitespace[116,117] ident[117,118] right-square-bracket[118,119] right-parenthesis[119,120] right-parenthesis[120,121] whitespace[121,122] left-curly-bracket[122,123] right-curly-bracket[123,124] whitespace[124,126] ident[126,131] left-square-bracket[131,132] ident[132,136] delim[136,137] string[137,144|138,143] whitespace[144,145] ident[145,146] right-square-bracket[146,147] whitespace[147,148] left-curly-bracket[148,149] right-curly-bracket[149,150] whitespace[150,151] ident[151,154] left-square-bracket[154,155] ident[155,158] delim[158,159] delim[159,160] string[160,168|161,167] whitespace[168,169] ident[169,170] right-square-bracket[170,171] left-square-bracket[171,172] ident[172,175] delim[175,176] delim[176,177] string[177,184|178,183] whitespace[184,185] ident[185,186] right-square-bracket[186,187] whitespace[187,188] left-curly-bracket[188,189] right-curly-bracket[189,190] whitespace[190,191] ident[191,198] colon[198,199] function[199,203|199,202] colon[203,204] function[204,208|204,207] left-square-bracket[208,209] ident[209,213] delim[213,214] string[214,221|215,220] whitespace[221,222] ident[222,223] right-square-bracket[223,224] comma[224,225] whitespace[225,226] left-square-bracket[226,227] ident[227,231] delim[231,232] string[232,242|233,241] whitespace[242,243] ident[243,244] right-square-bracket[244,245] right-parenthesis[245,246] right-parenthesis[246,247] whitespace[247,248] left-curly-bracket[248,249] right-curly-bracket[249,250] whitespace[250,252] left-square-bracket[252,253] ident[253,257] delim[257,258] ident[258,259] whitespace[259,262] ident[262,263] right-square-bracket[263,264] whitespace[264,265] left-curly-bracket[265,266] right-curly-bracket[266,267] whitespace[267,268] left-square-bracket[268,269] ident[269,273] delim[273,274] string[274,277|275,276] whitespace[277,280] ident[280,281] right-square-bracket[281,282] whitespace[282,283] left-curly-bracket[283,284] right-curly-bracket[284,285] whitespace[285,286] end=286
```

## parses: tree

```
Stylesheet[0,286]
  rules[0]: QualifiedRule[0,24] block[22,24]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,21] value="["
      value[0]: Ident[6,10] value="type"
      value[1]: Delim[10,11] value="="
      value[2]: String[11,18] value="radio" value[12,17]
      value[3]: Whitespace[18,19] value=" "
      value[4]: Ident[19,20] value="i"
    prelude[2]: Whitespace[21,22] value=" "
  rules[1]: QualifiedRule[25,64] block[62,64]
    prelude[0]: Ident[25,28] value="img"
    prelude[1]: SimpleBlock[28,45] value="["
      value[0]: Ident[29,32] value="alt"
      value[1]: Delim[32,33] value="~"
      value[2]: Delim[33,34] value="="
      value[3]: String[34,42] value="person" value[35,41]
      value[4]: Whitespace[42,43] value=" "
      value[5]: Ident[43,44] value="i"
    prelude[2]: SimpleBlock[45,61] value="["
      value[0]: Ident[46,49] value="src"
      value[1]: Delim[49,50] value="*"
      value[2]: Delim[50,51] value="="
      value[3]: String[51,58] value="lorem" value[52,57]
      value[4]: Whitespace[58,59] value=" "
      value[5]: Ident[59,60] value="i"
    prelude[3]: Whitespace[61,62] value=" "
  rules[2]: QualifiedRule[65,124] block[122,124]
    prelude[0]: Ident[65,72] value="section"
    prelude[1]: Colon[72,73] value=":"
    prelude[2]: Function[73,121] name="has" name[73,76]
      value[0]: Colon[77,78] value=":"
      value[1]: Function[78,120] name="not" name[78,81]
        value[0]: SimpleBlock[82,98] value="["
          value[0]: Ident[83,87] value="type"
          value[1]: Delim[87,88] value="="
          value[2]: String[88,95] value="radio" value[89,94]
          value[3]: Whitespace[95,96] value=" "
          value[4]: Ident[96,97] value="i"
        value[1]: Comma[98,99] value=","
        value[2]: Whitespace[99,100] value=" "
        value[3]: SimpleBlock[100,119] value="["
          value[0]: Ident[101,105] value="type"
          value[1]: Delim[105,106] value="="
          value[2]: String[106,116] value="checkbox" value[107,115]
          value[3]: Whitespace[116,117] value=" "
          value[4]: Ident[117,118] value="i"
    prelude[3]: Whitespace[121,122] value=" "
  rules[3]: QualifiedRule[126,150] block[148,150]
    prelude[0]: Ident[126,131] value="input"
    prelude[1]: SimpleBlock[131,147] value="["
      value[0]: Ident[132,136] value="type"
      value[1]: Delim[136,137] value="="
      value[2]: String[137,144] value="radio" value[138,143]
      value[3]: Whitespace[144,145] value=" "
      value[4]: Ident[145,146] value="I"
    prelude[2]: Whitespace[147,148] value=" "
  rules[4]: QualifiedRule[151,190] block[188,190]
    prelude[0]: Ident[151,154] value="img"
    prelude[1]: SimpleBlock[154,171] value="["
      value[0]: Ident[155,158] value="alt"
      value[1]: Delim[158,159] value="~"
      value[2]: Delim[159,160] value="="
      value[3]: String[160,168] value="person" value[161,167]
      value[4]: Whitespace[168,169] value=" "
      value[5]: Ident[169,170] value="I"
    prelude[2]: SimpleBlock[171,187] value="["
      value[0]: Ident[172,175] value="src"
      value[1]: Delim[175,176] value="*"
      value[2]: Delim[176,177] value="="
      value[3]: String[177,184] value="lorem" value[178,183]
      value[4]: Whitespace[184,185] value=" "
      value[5]: Ident[185,186] value="I"
    prelude[3]: Whitespace[187,188] value=" "
  rules[5]: QualifiedRule[191,250] block[248,250]
    prelude[0]: Ident[191,198] value="section"
    prelude[1]: Colon[198,199] value=":"
    prelude[2]: Function[199,247] name="has" name[199,202]
      value[0]: Colon[203,204] value=":"
      value[1]: Function[204,246] name="not" name[204,207]
        value[0]: SimpleBlock[208,224] value="["
          value[0]: Ident[209,213] value="type"
          value[1]: Delim[213,214] value="="
          value[2]: String[214,221] value="radio" value[215,220]
          value[3]: Whitespace[221,222] value=" "
          value[4]: Ident[222,223] value="I"
        value[1]: Comma[224,225] value=","
        value[2]: Whitespace[225,226] value=" "
        value[3]: SimpleBlock[226,245] value="["
          value[0]: Ident[227,231] value="type"
          value[1]: Delim[231,232] value="="
          value[2]: String[232,242] value="checkbox" value[233,241]
          value[3]: Whitespace[242,243] value=" "
          value[4]: Ident[243,244] value="I"
    prelude[3]: Whitespace[247,248] value=" "
  rules[6]: QualifiedRule[252,267] block[265,267]
    prelude[0]: SimpleBlock[252,264] value="["
      value[0]: Ident[253,257] value="type"
      value[1]: Delim[257,258] value="="
      value[2]: Ident[258,259] value="a"
      value[3]: Whitespace[259,262] value="   "
      value[4]: Ident[262,263] value="I"
    prelude[1]: Whitespace[264,265] value=" "
  rules[7]: QualifiedRule[268,285] block[283,285]
    prelude[0]: SimpleBlock[268,282] value="["
      value[0]: Ident[269,273] value="type"
      value[1]: Delim[273,274] value="="
      value[2]: String[274,277] value="a" value[275,276]
      value[3]: Whitespace[277,280] value="   "
      value[4]: Ident[280,281] value="I"
    prelude[1]: Whitespace[282,283] value=" "
```

## prints {"mode":"beautify"}: code

```
input[type="radio" i] {
}
img[alt~="person" i][src*="lorem" i] {
}
section:has(:not([type="radio" i], [type="checkbox" i])) {
}

input[type="radio" I] {
}
img[alt~="person" I][src*="lorem" I] {
}
section:has(:not([type="radio" I], [type="checkbox" I])) {
}

[type="a" I] {
}
[type="a" I] {
}

```

## prints {"mode":"copy"}: code

```
input[type="radio" i] {}
img[alt~="person" i][src*="lorem" i] {}
section:has(:not([type="radio" i], [type="checkbox" i])) {}

input[type="radio" I] {}
img[alt~="person" I][src*="lorem" I] {}
section:has(:not([type="radio" I], [type="checkbox" I])) {}

[type=a   I] {}
[type="a"   I] {}

```
