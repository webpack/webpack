## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] left-parenthesis[14,15] left-parenthesis[15,16] right-parenthesis[16,17] right-parenthesis[17,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] whitespace[40,41] at-keyword[41,47|42,47] whitespace[47,48] left-parenthesis[48,49] ident[49,54] delim[54,55] delim[55,56] left-parenthesis[56,57] dimension[57,60|57,58|58,60]integer right-parenthesis[60,61] right-parenthesis[61,62] whitespace[62,63] left-curly-bracket[63,64] whitespace[64,65] ident[65,66] whitespace[66,67] left-curly-bracket[67,68] whitespace[68,69] ident[69,72] colon[72,73] whitespace[73,74] number[74,75]integer whitespace[75,76] right-curly-bracket[76,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] at-keyword[80,86|81,86] whitespace[86,87] left-parenthesis[87,88] dimension[88,91|88,89|89,91]integer delim[91,92] delim[92,93] ident[93,98] delim[98,99] delim[99,100] left-parenthesis[100,101] dimension[101,104|101,102|102,104]integer right-parenthesis[104,105] right-parenthesis[105,106] whitespace[106,107] left-curly-bracket[107,108] whitespace[108,109] ident[109,110] whitespace[110,111] left-curly-bracket[111,112] whitespace[112,113] ident[113,117] colon[117,118] whitespace[118,119] number[119,120]integer whitespace[120,121] right-curly-bracket[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,125] at-keyword[125,131|126,131] whitespace[131,132] left-parenthesis[132,133] ident[133,138] delim[138,139] delim[139,140] dimension[140,143|140,141|141,143]integer right-parenthesis[143,144] whitespace[144,145] left-curly-bracket[145,146] whitespace[146,147] ident[147,148] whitespace[148,149] left-curly-bracket[149,150] whitespace[150,151] ident[151,156] colon[156,157] whitespace[157,158] number[158,159]integer whitespace[159,160] right-curly-bracket[160,161] whitespace[161,162] right-curly-bracket[162,163] whitespace[163,164] end=164
```

## parses: tree

```
Stylesheet[0,164]
  rules[0]: AtRule[0,40] name="media" name[1,6] block[20,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,19] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value="="
      value[2]: SimpleBlock[14,18] value="("
        value: SimpleBlock[15,17] value="("
    prelude[2]: Whitespace[19,20] value=" "
    rules: QualifiedRule[22,38] block[24,38]
      prelude[0]: Ident[22,23] value="a"
      prelude[1]: Whitespace[23,24] value=" "
      declarations: Declaration[26,37] name="color" name[26,31] value[33,36]
        value: Ident[33,36] value="red"
  rules[1]: AtRule[41,79] name="media" name[42,47] block[63,79]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: SimpleBlock[48,62] value="("
      value[0]: Ident[49,54] value="width"
      value[1]: Delim[54,55] value=">"
      value[2]: Delim[55,56] value="="
      value[3]: SimpleBlock[56,61] value="("
        value: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
    prelude[2]: Whitespace[62,63] value=" "
    rules: QualifiedRule[65,77] block[67,77]
      prelude[0]: Ident[65,66] value="a"
      prelude[1]: Whitespace[66,67] value=" "
      declarations: Declaration[69,76] name="top" name[69,72] value[74,75]
        value: Number[74,75] value=0 integer value[74,75]
  rules[2]: AtRule[80,124] name="media" name[81,86] block[107,124]
    prelude[0]: Whitespace[86,87] value=" "
    prelude[1]: SimpleBlock[87,106] value="("
      value[0]: Dimension[88,91] name="px" value=1 integer name[89,91] value[88,89]
      value[1]: Delim[91,92] value="<"
      value[2]: Delim[92,93] value="="
      value[3]: Ident[93,98] value="width"
      value[4]: Delim[98,99] value="<"
      value[5]: Delim[99,100] value="="
      value[6]: SimpleBlock[100,105] value="("
        value: Dimension[101,104] name="px" value=2 integer name[102,104] value[101,102]
    prelude[2]: Whitespace[106,107] value=" "
    rules: QualifiedRule[109,122] block[111,122]
      prelude[0]: Ident[109,110] value="a"
      prelude[1]: Whitespace[110,111] value=" "
      declarations: Declaration[113,121] name="left" name[113,117] value[119,120]
        value: Number[119,120] value=0 integer value[119,120]
  rules[3]: AtRule[125,163] name="media" name[126,131] block[145,163]
    prelude[0]: Whitespace[131,132] value=" "
    prelude[1]: SimpleBlock[132,144] value="("
      value[0]: Ident[133,138] value="width"
      value[1]: Delim[138,139] value=">"
      value[2]: Delim[139,140] value="="
      value[3]: Dimension[140,143] name="px" value=1 integer name[141,143] value[140,141]
    prelude[2]: Whitespace[144,145] value=" "
    rules: QualifiedRule[147,161] block[149,161]
      prelude[0]: Ident[147,148] value="a"
      prelude[1]: Whitespace[148,149] value=" "
      declarations: Declaration[151,160] name="right" name[151,156] value[158,159]
        value: Number[158,159] value=0 integer value[158,159]
```

## prints {"mode":"beautify"}: code

```
@media (width=(())) {
  a {
    color: red;
  }
}
@media (width>=(1px)) {
  a {
    top: 0;
  }
}
@media (1px<=width<=(2px)) {
  a {
    left: 0;
  }
}
@media (width>=1px) {
  a {
    right: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width=(())){a{color:red}}@media (width>=(1px)){a{top:0}}@media (1px<=width<=(2px)){a{left:0}}@media (width>=1px){a{right:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","safari 15.4"]}}: code

```
@media (width=(())){a{color:red}}@media (width>=(1px)){a{top:0}}@media (1px<=width<=(2px)){a{left:0}}@media (min-width:1px){a{right:0}}
```

## prints {"mode":"copy"}: code

```
@media (width=(())) { a { color: red } }
@media (width>=(1px)) { a { top: 0 } }
@media (1px<=width<=(2px)) { a { left: 0 } }
@media (width>=1px) { a { right: 0 } }

```
