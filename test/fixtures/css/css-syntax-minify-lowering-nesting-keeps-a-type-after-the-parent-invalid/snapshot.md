## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] delim[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] delim[25,26] delim[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,35] colon[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] right-curly-bracket[41,42] whitespace[42,43] delim[43,44] delim[44,45] ident[45,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,49] ident[49,54] colon[54,55] whitespace[55,56] ident[56,59] whitespace[59,60] right-curly-bracket[60,61] whitespace[61,62] colon[62,63] function[63,66|63,65] delim[66,67] ident[67,70] comma[70,71] whitespace[71,72] delim[72,73] ident[73,74] right-parenthesis[74,75] whitespace[75,76] left-curly-bracket[76,77] whitespace[77,78] ident[78,81] colon[81,82] whitespace[82,83] number[83,84]integer whitespace[84,85] right-curly-bracket[85,86] whitespace[86,87] right-curly-bracket[87,88] whitespace[88,89] left-square-bracket[89,90] ident[90,91] right-square-bracket[91,92] whitespace[92,93] left-curly-bracket[93,94] whitespace[94,95] colon[95,96] function[96,99|96,98] delim[99,100] ident[100,103] comma[103,104] whitespace[104,105] delim[105,106] ident[106,107] right-parenthesis[107,108] whitespace[108,109] left-curly-bracket[109,110] whitespace[110,111] ident[111,114] colon[114,115] whitespace[115,116] number[116,117]integer whitespace[117,118] right-curly-bracket[118,119] whitespace[119,120] right-curly-bracket[120,121] whitespace[121,122] delim[122,123] whitespace[123,124] left-curly-bracket[124,125] whitespace[125,126] colon[126,127] function[127,130|127,129] delim[130,131] ident[131,134] comma[134,135] whitespace[135,136] delim[136,137] ident[137,138] right-parenthesis[138,139] whitespace[139,140] left-curly-bracket[140,141] whitespace[141,142] ident[142,145] colon[145,146] whitespace[146,147] number[147,148]integer whitespace[148,149] right-curly-bracket[149,150] whitespace[150,151] delim[151,152] delim[152,153] ident[153,154] whitespace[154,155] left-curly-bracket[155,156] whitespace[156,157] ident[157,160] colon[160,161] whitespace[161,162] number[162,163]integer whitespace[163,164] right-curly-bracket[164,165] whitespace[165,166] delim[166,167] whitespace[167,168] delim[168,169] ident[169,170] whitespace[170,171] left-curly-bracket[171,172] whitespace[172,173] ident[173,176] colon[176,177] whitespace[177,178] number[178,179]integer whitespace[179,180] right-curly-bracket[180,181] whitespace[181,182] right-curly-bracket[182,183] whitespace[183,184] end=184
```

## parses: tree

```
Stylesheet[0,184]
  rules[0]: QualifiedRule[0,88] block[3,88]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    rules[0]: QualifiedRule[5,24] block[10,24]
      prelude[0]: Delim[5,6] value="&"
      prelude[1]: Ident[6,9] value="div"
      prelude[2]: Whitespace[9,10] value=" "
      declarations: Declaration[12,23] name="color" name[12,17] value[19,22]
        value: Ident[19,22] value="red"
    rules[1]: QualifiedRule[25,42] block[28,42]
      prelude[0]: Delim[25,26] value="&"
      prelude[1]: Delim[26,27] value="*"
      prelude[2]: Whitespace[27,28] value=" "
      declarations: Declaration[30,41] name="color" name[30,35] value[37,40]
        value: Ident[37,40] value="red"
    rules[2]: QualifiedRule[43,61] block[47,61]
      prelude[0]: Delim[43,44] value="&"
      prelude[1]: Delim[44,45] value="|"
      prelude[2]: Ident[45,46] value="b"
      prelude[3]: Whitespace[46,47] value=" "
      declarations: Declaration[49,60] name="color" name[49,54] value[56,59]
        value: Ident[56,59] value="red"
    rules[3]: QualifiedRule[62,86] block[76,86]
      prelude[0]: Colon[62,63] value=":"
      prelude[1]: Function[63,75] name="is" name[63,65]
        value[0]: Delim[66,67] value="&"
        value[1]: Ident[67,70] value="div"
        value[2]: Comma[70,71] value=","
        value[3]: Whitespace[71,72] value=" "
        value[4]: Delim[72,73] value="."
        value[5]: Ident[73,74] value="b"
      prelude[2]: Whitespace[75,76] value=" "
      declarations: Declaration[78,85] name="top" name[78,81] value[83,84]
        value: Number[83,84] value=0 integer value[83,84]
  rules[1]: QualifiedRule[89,121] block[93,121]
    prelude[0]: SimpleBlock[89,92] value="["
      value: Ident[90,91] value="x"
    prelude[1]: Whitespace[92,93] value=" "
    rules: QualifiedRule[95,119] block[109,119]
      prelude[0]: Colon[95,96] value=":"
      prelude[1]: Function[96,108] name="is" name[96,98]
        value[0]: Delim[99,100] value="&"
        value[1]: Ident[100,103] value="div"
        value[2]: Comma[103,104] value=","
        value[3]: Whitespace[104,105] value=" "
        value[4]: Delim[105,106] value="."
        value[5]: Ident[106,107] value="b"
      prelude[2]: Whitespace[108,109] value=" "
      declarations: Declaration[111,118] name="top" name[111,114] value[116,117]
        value: Number[116,117] value=0 integer value[116,117]
  rules[2]: QualifiedRule[122,183] block[124,183]
    prelude[0]: Delim[122,123] value="*"
    prelude[1]: Whitespace[123,124] value=" "
    rules[0]: QualifiedRule[126,150] block[140,150]
      prelude[0]: Colon[126,127] value=":"
      prelude[1]: Function[127,139] name="is" name[127,129]
        value[0]: Delim[130,131] value="&"
        value[1]: Ident[131,134] value="div"
        value[2]: Comma[134,135] value=","
        value[3]: Whitespace[135,136] value=" "
        value[4]: Delim[136,137] value="."
        value[5]: Ident[137,138] value="b"
      prelude[2]: Whitespace[139,140] value=" "
      declarations: Declaration[142,149] name="top" name[142,145] value[147,148]
        value: Number[147,148] value=0 integer value[147,148]
    rules[1]: QualifiedRule[151,165] block[155,165]
      prelude[0]: Delim[151,152] value="&"
      prelude[1]: Delim[152,153] value="."
      prelude[2]: Ident[153,154] value="c"
      prelude[3]: Whitespace[154,155] value=" "
      declarations: Declaration[157,164] name="top" name[157,160] value[162,163]
        value: Number[162,163] value=0 integer value[162,163]
    rules[2]: QualifiedRule[166,181] block[171,181]
      prelude[0]: Delim[166,167] value="&"
      prelude[1]: Whitespace[167,168] value=" "
      prelude[2]: Delim[168,169] value="."
      prelude[3]: Ident[169,170] value="d"
      prelude[4]: Whitespace[170,171] value=" "
      declarations: Declaration[173,180] name="top" name[173,176] value[178,179]
        value: Number[178,179] value=0 integer value[178,179]
```

## prints {"mode":"beautify"}: code

```
.a {
  &div {
    color: red;
  }
  &* {
    color: red;
  }
  &|b {
    color: red;
  }
  :is(&div, .b) {
    top: 0;
  }
}
[x] {
  :is(&div, .b) {
    top: 0;
  }
}
* {
  :is(&div, .b) {
    top: 0;
  }
  &.c {
    top: 0;
  }
  & .d {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&div{color:red}&*{color:red}&|b{color:red}:is(&div,.b){top:0}}[x]{:is(&div,.b){top:0}}*{:is(&div,.b){top:0}& .d,&.c{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(:is(.a)div,.b){top:0}:is(:is([x])div,.b){top:0}:is(:is(*)div,.b){top:0}* .d,.c{top:0}
```

## prints {"mode":"copy"}: code

```
.a { &div { color: red } &* { color: red } &|b { color: red } :is(&div, .b) { top: 0 } }
[x] { :is(&div, .b) { top: 0 } }
* { :is(&div, .b) { top: 0 } &.c { top: 0 } & .d { top: 0 } }

```
