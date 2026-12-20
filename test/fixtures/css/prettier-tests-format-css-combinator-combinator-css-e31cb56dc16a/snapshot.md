## tokenizes: tokens

```
ident[0,7] delim[7,8] ident[8,12] whitespace[12,13] delim[13,14] ident[14,20] delim[20,21] ident[21,28] whitespace[28,29] delim[29,30] whitespace[30,31] delim[31,32] ident[32,38] delim[38,39] ident[39,46] colon[46,47] ident[47,53] whitespace[53,54] left-curly-bracket[54,55] whitespace[55,56] right-curly-bracket[56,57] whitespace[57,59] delim[59,60] ident[60,61] whitespace[61,62] delim[62,63] ident[63,64] whitespace[64,65] left-curly-bracket[65,66] right-curly-bracket[66,67] whitespace[67,68] delim[68,69] ident[69,70] whitespace[70,71] delim[71,72] whitespace[72,73] delim[73,74] ident[74,75] whitespace[75,76] left-curly-bracket[76,77] right-curly-bracket[77,78] whitespace[78,79] delim[79,80] ident[80,81] whitespace[81,82] delim[82,83] whitespace[83,84] delim[84,85] ident[85,86] whitespace[86,87] left-curly-bracket[87,88] right-curly-bracket[88,89] whitespace[89,90] delim[90,91] ident[91,92] whitespace[92,93] delim[93,94] whitespace[94,95] delim[95,96] ident[96,97] whitespace[97,98] left-curly-bracket[98,99] right-curly-bracket[99,100] whitespace[100,101] delim[101,102] ident[102,103] delim[103,104] ident[104,105] whitespace[105,106] left-curly-bracket[106,107] right-curly-bracket[107,108] whitespace[108,109] delim[109,110] ident[110,111] whitespace[111,116] delim[116,117] ident[117,118] whitespace[118,119] left-curly-bracket[119,120] right-curly-bracket[120,121] whitespace[121,122] delim[122,123] ident[123,124] whitespace[124,129] delim[129,130] ident[130,131] whitespace[131,132] left-curly-bracket[132,133] right-curly-bracket[133,134] whitespace[134,135] end=135
```

## parses: tree

```
Stylesheet[0,135]
  rules[0]: QualifiedRule[0,57] block[54,57]
    prelude[0]: Ident[0,7] value="-Option"
    prelude[1]: Delim[7,8] value="/"
    prelude[2]: Ident[8,12] value="root"
    prelude[3]: Whitespace[12,13] value=" "
    prelude[4]: Delim[13,14] value="."
    prelude[5]: Ident[14,20] value="public"
    prelude[6]: Delim[20,21] value="/"
    prelude[7]: Ident[21,28] value="section"
    prelude[8]: Whitespace[28,29] value=" "
    prelude[9]: Delim[29,30] value="~"
    prelude[10]: Whitespace[30,31] value=" "
    prelude[11]: Delim[31,32] value="."
    prelude[12]: Ident[32,38] value="public"
    prelude[13]: Delim[38,39] value="/"
    prelude[14]: Ident[39,46] value="section"
    prelude[15]: Colon[46,47] value=":"
    prelude[16]: Ident[47,53] value="before"
    prelude[17]: Whitespace[53,54] value=" "
  rules[1]: QualifiedRule[59,67] block[65,67]
    prelude[0]: Delim[59,60] value="."
    prelude[1]: Ident[60,61] value="x"
    prelude[2]: Whitespace[61,62] value=" "
    prelude[3]: Delim[62,63] value="."
    prelude[4]: Ident[63,64] value="y"
    prelude[5]: Whitespace[64,65] value=" "
  rules[2]: QualifiedRule[68,78] block[76,78]
    prelude[0]: Delim[68,69] value="."
    prelude[1]: Ident[69,70] value="x"
    prelude[2]: Whitespace[70,71] value=" "
    prelude[3]: Delim[71,72] value=">"
    prelude[4]: Whitespace[72,73] value=" "
    prelude[5]: Delim[73,74] value="."
    prelude[6]: Ident[74,75] value="y"
    prelude[7]: Whitespace[75,76] value=" "
  rules[3]: QualifiedRule[79,89] block[87,89]
    prelude[0]: Delim[79,80] value="."
    prelude[1]: Ident[80,81] value="x"
    prelude[2]: Whitespace[81,82] value=" "
    prelude[3]: Delim[82,83] value="~"
    prelude[4]: Whitespace[83,84] value=" "
    prelude[5]: Delim[84,85] value="."
    prelude[6]: Ident[85,86] value="y"
    prelude[7]: Whitespace[86,87] value=" "
  rules[4]: QualifiedRule[90,100] block[98,100]
    prelude[0]: Delim[90,91] value="."
    prelude[1]: Ident[91,92] value="x"
    prelude[2]: Whitespace[92,93] value=" "
    prelude[3]: Delim[93,94] value="+"
    prelude[4]: Whitespace[94,95] value=" "
    prelude[5]: Delim[95,96] value="."
    prelude[6]: Ident[96,97] value="y"
    prelude[7]: Whitespace[97,98] value=" "
  rules[5]: QualifiedRule[101,108] block[106,108]
    prelude[0]: Delim[101,102] value="."
    prelude[1]: Ident[102,103] value="x"
    prelude[2]: Delim[103,104] value="."
    prelude[3]: Ident[104,105] value="y"
    prelude[4]: Whitespace[105,106] value=" "
  rules[6]: QualifiedRule[109,121] block[119,121]
    prelude[0]: Delim[109,110] value="."
    prelude[1]: Ident[110,111] value="x"
    prelude[2]: Whitespace[111,116] value="     "
    prelude[3]: Delim[116,117] value="."
    prelude[4]: Ident[117,118] value="y"
    prelude[5]: Whitespace[118,119] value=" "
  rules[7]: QualifiedRule[122,134] block[132,134]
    prelude[0]: Delim[122,123] value="."
    prelude[1]: Ident[123,124] value="x"
    prelude[2]: Whitespace[124,129] value="\n    "
    prelude[3]: Delim[129,130] value="."
    prelude[4]: Ident[130,131] value="y"
    prelude[5]: Whitespace[131,132] value=" "
```

## prints {"mode":"beautify"}: code

```
-Option/root .public/section ~ .public/section:before {
}

.x .y {
}
.x > .y {
}
.x ~ .y {
}
.x + .y {
}
.x.y {
}
.x .y {
}
.x .y {
}

```

## prints {"mode":"copy"}: code

```
-Option/root .public/section ~ .public/section:before {
}

.x .y {}
.x > .y {}
.x ~ .y {}
.x + .y {}
.x.y {}
.x     .y {}
.x
    .y {}

```
