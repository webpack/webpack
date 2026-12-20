## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,17] whitespace[17,18] delim[18,19] whitespace[19,20] dimension[20,25|20,22|22,25]integer right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,31] delim[31,32] ident[32,38] whitespace[38,39] delim[39,40] whitespace[40,41] delim[41,42] ident[42,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,53] ident[53,67] colon[67,68] whitespace[68,69] function[69,75|69,74] dimension[75,81|75,78|78,81]number comma[81,82] whitespace[82,83] dimension[83,87|83,84|84,87]integer comma[87,88] whitespace[88,89] dimension[89,93|89,90|90,93]integer right-parenthesis[93,94] semicolon[94,95] whitespace[95,98] right-curly-bracket[98,99] whitespace[99,100] right-curly-bracket[100,101] whitespace[101,103] at-keyword[103,109|104,109] whitespace[109,110] left-parenthesis[110,111] delim[111,112] ident[112,118] right-parenthesis[118,119] whitespace[119,120] ident[120,122] whitespace[122,123] left-parenthesis[123,124] delim[124,125] ident[125,140] right-parenthesis[140,141] whitespace[141,142] left-curly-bracket[142,143] whitespace[143,146] colon[146,147] ident[147,152] whitespace[152,153] delim[153,154] whitespace[154,155] delim[155,156] ident[156,169] whitespace[169,170] left-curly-bracket[170,171] whitespace[171,176] ident[176,199] colon[199,200] whitespace[200,201] string[201,207|202,206] whitespace[207,208] number[208,211]integer comma[211,212] whitespace[212,213] string[213,219|214,218] whitespace[219,220] number[220,222]integer semicolon[222,223] whitespace[223,226] right-curly-bracket[226,227] whitespace[227,228] right-curly-bracket[228,229] whitespace[229,230] end=230
```

## parses: tree

```
Stylesheet[0,230]
  rules[0]: AtRule[0,101] name="container" name[1,10] block[27,101]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,26] value="("
      value[0]: Ident[12,17] value="width"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value=">"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Dimension[20,25] name="rem" value=30 integer name[22,25] value[20,22]
    prelude[2]: Whitespace[26,27] value=" "
    rules: QualifiedRule[31,99] block[47,99]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,38] value="layout"
      prelude[2]: Whitespace[38,39] value=" "
      prelude[3]: Delim[39,40] value=">"
      prelude[4]: Whitespace[40,41] value=" "
      prelude[5]: Delim[41,42] value="."
      prelude[6]: Ident[42,46] value="item"
      prelude[7]: Whitespace[46,47] value=" "
      declarations: Declaration[53,94] name="padding-inline" name[53,67] value[69,94]
        value: Function[69,94] name="clamp" name[69,74]
          value[0]: Dimension[75,81] name="rem" value=0.5 name[78,81] value[75,78]
          value[1]: Comma[81,82] value=","
          value[2]: Whitespace[82,83] value=" "
          value[3]: Dimension[83,87] name="cqw" value=2 integer name[84,87] value[83,84]
          value[4]: Comma[87,88] value=","
          value[5]: Whitespace[88,89] value=" "
          value[6]: Dimension[89,93] name="rem" value=1 integer name[90,93] value[89,90]
  rules[1]: AtRule[103,229] name="scope" name[104,109] block[142,229]
    prelude[0]: Whitespace[109,110] value=" "
    prelude[1]: SimpleBlock[110,119] value="("
      value[0]: Delim[111,112] value="."
      value[1]: Ident[112,118] value="dialog"
    prelude[2]: Whitespace[119,120] value=" "
    prelude[3]: Ident[120,122] value="to"
    prelude[4]: Whitespace[122,123] value=" "
    prelude[5]: SimpleBlock[123,141] value="("
      value[0]: Delim[124,125] value="."
      value[1]: Ident[125,140] value="dialog__content"
    prelude[6]: Whitespace[141,142] value=" "
    rules: QualifiedRule[146,227] block[170,227]
      prelude[0]: Colon[146,147] value=":"
      prelude[1]: Ident[147,152] value="scope"
      prelude[2]: Whitespace[152,153] value=" "
      prelude[3]: Delim[153,154] value=">"
      prelude[4]: Whitespace[154,155] value=" "
      prelude[5]: Delim[155,156] value="."
      prelude[6]: Ident[156,169] value="dialog__title"
      prelude[7]: Whitespace[169,170] value=" "
      declarations: Declaration[176,222] name="font-variation-settings" name[176,199] value[201,222]
        value[0]: String[201,207] value="wght" value[202,206]
        value[1]: Whitespace[207,208] value=" "
        value[2]: Number[208,211] value=600 integer value[208,211]
        value[3]: Comma[211,212] value=","
        value[4]: Whitespace[212,213] value=" "
        value[5]: String[213,219] value="opsz" value[214,218]
        value[6]: Whitespace[219,220] value=" "
        value[7]: Number[220,222] value=14 integer value[220,222]
```

## prints {"mode":"beautify"}: code

```
@container (width > 30rem) {
  .layout > .item {
    padding-inline: clamp(0.5rem, 2cqw, 1rem);
  }
}

@scope (.dialog) to (.dialog__content) {
  :scope > .dialog__title {
    font-variation-settings:
      "wght" 600,
      "opsz" 14;
  }
}

```

## prints {"mode":"minify"}: code

```
@container(width>30rem){.layout>.item{padding-inline:clamp(.5rem,2cqw,1rem)}}@scope(.dialog) to (.dialog__content){:scope>.dialog__title{font-variation-settings:"wght"600,"opsz"14}}
```

## prints {"mode":"copy"}: code

```
@container (width > 30rem) {
  .layout > .item {
    padding-inline: clamp(0.5rem, 2cqw, 1rem);
  }
}

@scope (.dialog) to (.dialog__content) {
  :scope > .dialog__title {
    font-variation-settings: "wght" 600, "opsz" 14;
  }
}

```
