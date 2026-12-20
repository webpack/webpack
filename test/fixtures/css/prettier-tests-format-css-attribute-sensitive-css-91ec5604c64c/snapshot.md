## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,7] whitespace[7,8] ident[8,9] right-square-bracket[9,10] comma[10,11] whitespace[11,12] left-square-bracket[12,13] ident[13,17] delim[17,18] ident[18,20] right-square-bracket[20,21] comma[21,22] whitespace[22,23] left-square-bracket[23,24] ident[24,28] delim[28,29] string[29,32|30,31] whitespace[32,33] ident[33,34] right-square-bracket[34,35] whitespace[35,36] comma[36,37] whitespace[37,38] left-square-bracket[38,39] ident[39,43] delim[43,44] string[44,49|45,48] right-square-bracket[49,50] comma[50,51] whitespace[51,52] left-square-bracket[52,53] ident[53,57] delim[57,58] ident[58,59] whitespace[59,62] ident[62,63] right-square-bracket[63,64] comma[64,65] whitespace[65,66] left-square-bracket[66,67] ident[67,71] delim[71,72] string[72,75|73,74] whitespace[75,78] ident[78,79] right-square-bracket[79,80] left-curly-bracket[80,81] right-curly-bracket[81,82] whitespace[82,84] left-square-bracket[84,85] ident[85,89] delim[89,90] ident[90,91] whitespace[91,94] ident[94,95] right-square-bracket[95,96] whitespace[96,97] left-curly-bracket[97,98] right-curly-bracket[98,99] whitespace[99,100] left-square-bracket[100,101] ident[101,105] delim[105,106] string[106,109|107,108] whitespace[109,112] ident[112,113] right-square-bracket[113,114] whitespace[114,115] left-curly-bracket[115,116] right-curly-bracket[116,117] whitespace[117,119] left-square-bracket[119,120] ident[120,124] delim[124,125] ident[125,126] whitespace[126,129] ident[129,130] right-square-bracket[130,131] whitespace[131,132] left-curly-bracket[132,133] right-curly-bracket[133,134] whitespace[134,135] left-square-bracket[135,136] ident[136,140] delim[140,141] string[141,144|142,143] whitespace[144,147] ident[147,148] right-square-bracket[148,149] whitespace[149,150] left-curly-bracket[150,151] right-curly-bracket[151,152] whitespace[152,153] end=153
```

## parses: tree

```
Stylesheet[0,153]
  rules[0]: QualifiedRule[0,82] block[80,82]
    prelude[0]: SimpleBlock[0,10] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,7] value="a"
      value[3]: Whitespace[7,8] value=" "
      value[4]: Ident[8,9] value="s"
    prelude[1]: Comma[10,11] value=","
    prelude[2]: Whitespace[11,12] value="\n"
    prelude[3]: SimpleBlock[12,21] value="["
      value[0]: Ident[13,17] value="type"
      value[1]: Delim[17,18] value="="
      value[2]: Ident[18,20] value="as"
    prelude[4]: Comma[21,22] value=","
    prelude[5]: Whitespace[22,23] value="\n"
    prelude[6]: SimpleBlock[23,35] value="["
      value[0]: Ident[24,28] value="type"
      value[1]: Delim[28,29] value="="
      value[2]: String[29,32] value="a" value[30,31]
      value[3]: Whitespace[32,33] value=" "
      value[4]: Ident[33,34] value="s"
    prelude[7]: Whitespace[35,36] value=" "
    prelude[8]: Comma[36,37] value=","
    prelude[9]: Whitespace[37,38] value="\n"
    prelude[10]: SimpleBlock[38,50] value="["
      value[0]: Ident[39,43] value="type"
      value[1]: Delim[43,44] value="="
      value[2]: String[44,49] value="a s" value[45,48]
    prelude[11]: Comma[50,51] value=","
    prelude[12]: Whitespace[51,52] value="\n"
    prelude[13]: SimpleBlock[52,64] value="["
      value[0]: Ident[53,57] value="type"
      value[1]: Delim[57,58] value="="
      value[2]: Ident[58,59] value="a"
      value[3]: Whitespace[59,62] value="   "
      value[4]: Ident[62,63] value="s"
    prelude[14]: Comma[64,65] value=","
    prelude[15]: Whitespace[65,66] value="\n"
    prelude[16]: SimpleBlock[66,80] value="["
      value[0]: Ident[67,71] value="type"
      value[1]: Delim[71,72] value="="
      value[2]: String[72,75] value="a" value[73,74]
      value[3]: Whitespace[75,78] value="   "
      value[4]: Ident[78,79] value="s"
  rules[1]: QualifiedRule[84,99] block[97,99]
    prelude[0]: SimpleBlock[84,96] value="["
      value[0]: Ident[85,89] value="type"
      value[1]: Delim[89,90] value="="
      value[2]: Ident[90,91] value="a"
      value[3]: Whitespace[91,94] value="   "
      value[4]: Ident[94,95] value="S"
    prelude[1]: Whitespace[96,97] value=" "
  rules[2]: QualifiedRule[100,117] block[115,117]
    prelude[0]: SimpleBlock[100,114] value="["
      value[0]: Ident[101,105] value="type"
      value[1]: Delim[105,106] value="="
      value[2]: String[106,109] value="a" value[107,108]
      value[3]: Whitespace[109,112] value="   "
      value[4]: Ident[112,113] value="S"
    prelude[1]: Whitespace[114,115] value=" "
  rules[3]: QualifiedRule[119,134] block[132,134]
    prelude[0]: SimpleBlock[119,131] value="["
      value[0]: Ident[120,124] value="type"
      value[1]: Delim[124,125] value="="
      value[2]: Ident[125,126] value="a"
      value[3]: Whitespace[126,129] value="   "
      value[4]: Ident[129,130] value="x"
    prelude[1]: Whitespace[131,132] value=" "
  rules[4]: QualifiedRule[135,152] block[150,152]
    prelude[0]: SimpleBlock[135,149] value="["
      value[0]: Ident[136,140] value="type"
      value[1]: Delim[140,141] value="="
      value[2]: String[141,144] value="a" value[142,143]
      value[3]: Whitespace[144,147] value="   "
      value[4]: Ident[147,148] value="x"
    prelude[1]: Whitespace[149,150] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="a" s],
[type="as"],
[type="a" s],
[type="a s"],
[type="a" s],
[type="a" s] {
}

[type="a" S] {
}
[type="a" S] {
}

[type="a" x] {
}
[type="a" x] {
}

```

## prints {"mode":"copy"}: code

```
[type=a s],
[type=as],
[type="a" s] ,
[type="a s"],
[type=a   s],
[type="a"   s]{}

[type=a   S] {}
[type="a"   S] {}

[type=a   x] {}
[type='a'   x] {}

```
