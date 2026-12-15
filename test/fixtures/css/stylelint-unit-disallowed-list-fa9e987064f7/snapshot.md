## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,33] colon[33,34] whitespace[34,35] dimension[35,40|35,38|38,40]integer right-parenthesis[40,41] whitespace[41,42] ident[42,45] whitespace[45,46] left-parenthesis[46,47] ident[47,53] colon[53,54] whitespace[54,55] dimension[55,60|55,58|58,60]integer right-parenthesis[60,61] whitespace[61,62] ident[62,65] whitespace[65,66] left-parenthesis[66,67] ident[67,97] colon[97,98] whitespace[98,99] dimension[99,102|99,100|100,102]integer right-parenthesis[102,103] whitespace[103,104] left-curly-bracket[104,105] whitespace[105,106] ident[106,110] whitespace[110,111] left-curly-bracket[111,112] whitespace[112,113] ident[113,124] colon[124,125] whitespace[125,126] number[126,129]number whitespace[129,130] right-curly-bracket[130,131] whitespace[131,132] right-curly-bracket[132,133] end=133
```

## parses: tree

```
Stylesheet[0,133]
  rules: AtRule[0,133] name="media" name[1,6] block[104,133]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="screen"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Ident[19,22] value="and"
    prelude[6]: Whitespace[22,23] value=" "
    prelude[7]: SimpleBlock[23,41] value="("
      value[0]: Ident[24,33] value="min-width"
      value[1]: Colon[33,34] value=":"
      value[2]: Whitespace[34,35] value=" "
      value[3]: Dimension[35,40] name="px" value=320 integer name[38,40] value[35,38]
    prelude[8]: Whitespace[41,42] value=" "
    prelude[9]: Ident[42,45] value="and"
    prelude[10]: Whitespace[45,46] value=" "
    prelude[11]: SimpleBlock[46,61] value="("
      value[0]: Ident[47,53] value="height"
      value[1]: Colon[53,54] value=":"
      value[2]: Whitespace[54,55] value=" "
      value[3]: Dimension[55,60] name="px" value=480 integer name[58,60] value[55,58]
    prelude[12]: Whitespace[61,62] value=" "
    prelude[13]: Ident[62,65] value="and"
    prelude[14]: Whitespace[65,66] value=" "
    prelude[15]: SimpleBlock[66,103] value="("
      value[0]: Ident[67,97] value="-webkit-min-device-pixel-ratio"
      value[1]: Colon[97,98] value=":"
      value[2]: Whitespace[98,99] value=" "
      value[3]: Dimension[99,102] name="px" value=2 integer name[100,102] value[99,100]
    prelude[16]: Whitespace[103,104] value=" "
    rules: QualifiedRule[106,131] block[111,131]
      prelude[0]: Ident[106,110] value="body"
      prelude[1]: Whitespace[110,111] value=" "
      declarations: Declaration[113,130] name="line-height" name[113,124] value[126,129]
        value: Number[126,129] value=1.4 value[126,129]
```

## prints {"mode":"beautify"}: code

```
@media only screen and (min-width: 320px) and (height: 480px) and (-webkit-min-device-pixel-ratio: 2px) {
  body {
    line-height: 1.4;
  }
}

```

## prints {"mode":"minify"}: code

```
@media only screen and (width>=320px) and (height:480px) and (-webkit-min-device-pixel-ratio:2px){body{line-height:1.4}}
```

## prints {"mode":"copy"}: code

```
@media only screen and (min-width: 320px) and (height: 480px) and (-webkit-min-device-pixel-ratio: 2px) { body { line-height: 1.4 } }
```
