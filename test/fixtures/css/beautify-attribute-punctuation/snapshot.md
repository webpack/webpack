## tokenizes: tokens

```
ident[0,5] left-square-bracket[5,6] whitespace[6,7] ident[7,11] whitespace[11,12] delim[12,13] whitespace[13,14] string[14,21|15,20] whitespace[21,22] ident[22,23] whitespace[23,24] right-square-bracket[24,25] comma[25,26] ident[26,27] left-square-bracket[27,28] ident[28,32] whitespace[32,33] delim[33,34] delim[34,35] whitespace[35,36] string[36,39|37,38] right-square-bracket[39,40] comma[40,41] ident[41,45] left-square-bracket[45,46] ident[46,50] whitespace[50,51] delim[51,52] delim[52,53] whitespace[53,54] string[54,58|55,57] right-square-bracket[58,59] whitespace[59,60] left-curly-bracket[60,61] right-curly-bracket[61,62] whitespace[62,63] ident[63,66] delim[66,67] ident[67,68] left-square-bracket[68,69] whitespace[69,70] ident[70,75] delim[75,76] ident[76,80] whitespace[80,81] delim[81,82] whitespace[82,83] string[83,91|84,90] whitespace[91,92] right-square-bracket[92,93] left-square-bracket[93,94] ident[94,104] delim[104,105] ident[105,109] whitespace[109,110] ident[110,111] right-square-bracket[111,112] whitespace[112,113] left-curly-bracket[113,114] right-curly-bracket[114,115] whitespace[115,116] left-square-bracket[116,117] delim[117,118] whitespace[118,119] ident[119,128] delim[128,129] string[129,138|130,137] right-square-bracket[138,139] comma[139,140] left-square-bracket[140,141] ident[141,143] whitespace[143,144] delim[144,145] ident[145,154] delim[154,155] string[155,164|156,163] right-square-bracket[164,165] whitespace[165,166] left-curly-bracket[166,167] right-curly-bracket[167,168] whitespace[168,169] colon[169,170] function[170,173|170,172] left-square-bracket[173,174] ident[174,184] whitespace[184,185] delim[185,186] whitespace[186,187] string[187,192|188,191] right-square-bracket[192,193] comma[193,194] left-square-bracket[194,195] ident[195,205] whitespace[205,206] delim[206,207] whitespace[207,208] string[208,213|209,212] right-square-bracket[213,214] right-parenthesis[214,215] whitespace[215,216] left-curly-bracket[216,217] right-curly-bracket[217,218] whitespace[218,219] at-keyword[219,228|220,228] whitespace[228,229] function[229,238|229,237] ident[238,243] left-square-bracket[243,244] ident[244,248] whitespace[248,249] delim[249,250] whitespace[250,251] string[251,258|252,257] whitespace[258,259] ident[259,260] right-square-bracket[260,261] right-parenthesis[261,262] whitespace[262,263] left-curly-bracket[263,264] right-curly-bracket[264,265] whitespace[265,266] end=266
```

## parses: tree

```
Stylesheet[0,266]
  rules[0]: QualifiedRule[0,62] block[60,62]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: SimpleBlock[5,25] value="["
      value[0]: Whitespace[6,7] value=" "
      value[1]: Ident[7,11] value="type"
      value[2]: Whitespace[11,12] value=" "
      value[3]: Delim[12,13] value="="
      value[4]: Whitespace[13,14] value=" "
      value[5]: String[14,21] value="radio" value[15,20]
      value[6]: Whitespace[21,22] value=" "
      value[7]: Ident[22,23] value="I"
      value[8]: Whitespace[23,24] value=" "
    prelude[2]: Comma[25,26] value=","
    prelude[3]: Ident[26,27] value="a"
    prelude[4]: SimpleBlock[27,40] value="["
      value[0]: Ident[28,32] value="href"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Delim[33,34] value="^"
      value[3]: Delim[34,35] value="="
      value[4]: Whitespace[35,36] value=" "
      value[5]: String[36,39] value="#" value[37,38]
    prelude[5]: Comma[40,41] value=","
    prelude[6]: Ident[41,45] value="span"
    prelude[7]: SimpleBlock[45,59] value="["
      value[0]: Ident[46,50] value="lang"
      value[1]: Whitespace[50,51] value=" "
      value[2]: Delim[51,52] value="|"
      value[3]: Delim[52,53] value="="
      value[4]: Whitespace[53,54] value=" "
      value[5]: String[54,58] value="zh" value[55,57]
    prelude[8]: Whitespace[59,60] value=" "
  rules[1]: QualifiedRule[63,115] block[113,115]
    prelude[0]: Ident[63,66] value="svg"
    prelude[1]: Delim[66,67] value="|"
    prelude[2]: Ident[67,68] value="a"
    prelude[3]: SimpleBlock[68,93] value="["
      value[0]: Whitespace[69,70] value=" "
      value[1]: Ident[70,75] value="xlink"
      value[2]: Delim[75,76] value="|"
      value[3]: Ident[76,80] value="href"
      value[4]: Whitespace[80,81] value=" "
      value[5]: Delim[81,82] value="="
      value[6]: Whitespace[82,83] value=" "
      value[7]: String[83,91] value="target" value[84,90]
      value[8]: Whitespace[91,92] value=" "
    prelude[4]: SimpleBlock[93,112] value="["
      value[0]: Ident[94,104] value="data-value"
      value[1]: Delim[104,105] value="="
      value[2]: Ident[105,109] value="word"
      value[3]: Whitespace[109,110] value=" "
      value[4]: Ident[110,111] value="s"
    prelude[5]: Whitespace[112,113] value=" "
  rules[2]: QualifiedRule[116,168] block[166,168]
    prelude[0]: SimpleBlock[116,139] value="["
      value[0]: Delim[117,118] value="|"
      value[1]: Whitespace[118,119] value=" "
      value[2]: Ident[119,128] value="attribute"
      value[3]: Delim[128,129] value="="
      value[4]: String[129,138] value="invalid" value[130,137]
    prelude[1]: Comma[139,140] value=","
    prelude[2]: SimpleBlock[140,165] value="["
      value[0]: Ident[141,143] value="ns"
      value[1]: Whitespace[143,144] value=" "
      value[2]: Delim[144,145] value="|"
      value[3]: Ident[145,154] value="attribute"
      value[4]: Delim[154,155] value="="
      value[5]: String[155,164] value="invalid" value[156,163]
    prelude[3]: Whitespace[165,166] value=" "
  rules[3]: QualifiedRule[169,218] block[216,218]
    prelude[0]: Colon[169,170] value=":"
    prelude[1]: Function[170,215] name="is" name[170,172]
      value[0]: SimpleBlock[173,193] value="["
        value[0]: Ident[174,184] value="data-value"
        value[1]: Whitespace[184,185] value=" "
        value[2]: Delim[185,186] value="="
        value[3]: Whitespace[186,187] value=" "
        value[4]: String[187,192] value="a,b" value[188,191]
      value[1]: Comma[193,194] value=","
      value[2]: SimpleBlock[194,214] value="["
        value[0]: Ident[195,205] value="data-value"
        value[1]: Whitespace[205,206] value=" "
        value[2]: Delim[206,207] value="="
        value[3]: Whitespace[207,208] value=" "
        value[4]: String[208,213] value="a\"b" value[209,212]
    prelude[2]: Whitespace[215,216] value=" "
  rules[4]: AtRule[219,265] name="supports" name[220,228] block[263,265]
    prelude[0]: Whitespace[228,229] value=" "
    prelude[1]: Function[229,262] name="selector" name[229,237]
      value[0]: Ident[238,243] value="input"
      value[1]: SimpleBlock[243,261] value="["
        value[0]: Ident[244,248] value="type"
        value[1]: Whitespace[248,249] value=" "
        value[2]: Delim[249,250] value="="
        value[3]: Whitespace[250,251] value=" "
        value[4]: String[251,258] value="radio" value[252,257]
        value[5]: Whitespace[258,259] value=" "
        value[6]: Ident[259,260] value="i"
    prelude[2]: Whitespace[262,263] value=" "
```

## prints {"mode":"beautify"}: code

```
input[type="radio" I],
a[href^="#"],
span[lang|="zh"] {
}
svg|a[xlink|href="target"][data-value="word" s] {
}
[|attribute="invalid"],
[ns|attribute="invalid"] {
}
:is([data-value="a,b"], [data-value='a"b']) {
}
@supports selector(input[type="radio" i]) {
}

```

## prints {"mode":"copy"}: code

```
input[ type = "radio" I ],a[href ^= "#"],span[lang |= "zh"] {}
svg|a[ xlink|href = "target" ][data-value=word s] {}
[| attribute="invalid"],[ns |attribute="invalid"] {}
:is([data-value = "a,b"],[data-value = 'a"b']) {}
@supports selector(input[type = "radio" i]) {}

```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
input[type="radio" I],
a[href^="#"],
span[lang|="zh"] {
}
svg|a[xlink|href="target"][data-value="word" s] {
}
[|attribute="invalid"],
[ns|attribute="invalid"] {
}
:is(
  [data-value="a,b"],
  [data-value='a"b']
) {
}
@supports selector(
  input[type="radio" i]
) {
}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
input[type="radio" I],
a[href^="#"],
span[lang|="zh"] {
}
svg|a[xlink|href="target"][data-value="word" s] {
}
[|attribute="invalid"],
[ns|attribute="invalid"] {
}
:is(
    [data-value="a,b"],
    [data-value='a"b']
) {
}
@supports selector(
    input[type="radio" i]
) {
}

```
