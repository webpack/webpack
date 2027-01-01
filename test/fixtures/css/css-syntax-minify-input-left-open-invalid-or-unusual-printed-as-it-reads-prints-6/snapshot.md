## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] left-parenthesis[10,11] ident[11,14] right-parenthesis[14,15] left-curly-bracket[15,16] colon[16,17] ident[17,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] ident[23,24] right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,39|27,39] whitespace[39,40] function[40,43|40,42] ident[43,52] colon[52,53] dimension[53,71|53,54|54,71]integer whitespace[71,72] colon[72,73] ident[73,76] whitespace[76,77] ident[77,79] semicolon[79,80] right-curly-bracket[80,81] delim[81,82] ident[82,83] left-curly-bracket[83,84] at-keyword[84,90|85,90] whitespace[90,91] left-parenthesis[91,92] ident[92,95] right-parenthesis[95,96] left-curly-bracket[96,97] colon[97,98] ident[98,101] left-curly-bracket[101,102] ident[102,103] colon[103,104] ident[104,105] right-curly-bracket[105,106] right-curly-bracket[106,107] at-keyword[107,120|108,120] whitespace[120,121] function[121,124|121,123] ident[124,133] colon[133,134] dimension[134,152|134,135|135,152]integer whitespace[152,153] colon[153,154] ident[154,157] whitespace[157,158] ident[158,160] semicolon[160,161] right-curly-bracket[161,162] end=162
```

## parses: tree

```
Stylesheet[0,162]
  rules: QualifiedRule[0,162] block[2,162]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: AtRule[3,26] name="media" name[4,9] block[15,26]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: SimpleBlock[10,15] value="("
        value: Ident[11,14] value="--m"
      rules: QualifiedRule[16,25] block[20,25]
        prelude[0]: Colon[16,17] value=":"
        prelude[1]: Ident[17,20] value="--h"
        declarations: Declaration[21,24] name="b" name[21,22] value[23,24]
          value: Ident[23,24] value="c"
    rules[1]: AtRule[26,162] name="custom-media" name[27,39]
      prelude[0]: Whitespace[39,40] value=" "
      prelude[1]: Function[40,162] name="--" name[40,42]
        value[0]: Ident[43,52] value="min-width"
        value[1]: Colon[52,53] value=":"
        value[2]: Dimension[53,71] name="pxcustom-selector" value=1 integer name[54,71] value[53,54]
        value[3]: Whitespace[71,72] value=" "
        value[4]: Colon[72,73] value=":"
        value[5]: Ident[73,76] value="--h"
        value[6]: Whitespace[76,77] value=" "
        value[7]: Ident[77,79] value="h1"
        value[8]: Semicolon[79,80] value=";"
        value[9]: RightCurlyBracket[80,81] value="}"
        value[10]: Delim[81,82] value="."
        value[11]: Ident[82,83] value="p"
        value[12]: SimpleBlock[83,162] value="{"
          value[0]: AtKeyword[84,90] value="media" name[85,90]
          value[1]: Whitespace[90,91] value=" "
          value[2]: SimpleBlock[91,96] value="("
            value: Ident[92,95] value="--m"
          value[3]: SimpleBlock[96,107] value="{"
            value[0]: Colon[97,98] value=":"
            value[1]: Ident[98,101] value="--h"
            value[2]: SimpleBlock[101,106] value="{"
              value[0]: Ident[102,103] value="b"
              value[1]: Colon[103,104] value=":"
              value[2]: Ident[104,105] value="c"
          value[4]: AtKeyword[107,120] value="custom-media" name[108,120]
          value[5]: Whitespace[120,121] value=" "
          value[6]: Function[121,162] name="--" name[121,123]
            value[0]: Ident[124,133] value="min-width"
            value[1]: Colon[133,134] value=":"
            value[2]: Dimension[134,152] name="pxcustom-selector" value=1 integer name[135,152] value[134,135]
            value[3]: Whitespace[152,153] value=" "
            value[4]: Colon[153,154] value=":"
            value[5]: Ident[154,157] value="--h"
            value[6]: Whitespace[157,158] value=" "
            value[7]: Ident[158,160] value="h1"
            value[8]: Semicolon[160,161] value=";"
            value[9]: RightCurlyBracket[161,162] value="}"
```

## prints {"mode":"beautify"}: code

```
.p {
  @media (--m) {
    :--h {
      b: c;
    }
  }
  @custom-media --(min-width:1pxcustom-selector :--h h1;}.p{@media (--m){:--h{b:c}}@custom-media --(min-width:1pxcustom-selector :--h h1;})});
}

```

## prints {"mode":"minify"}: code

```
.p{@media (--m){:--h{b:c}}@custom-media --(min-width:1pxcustom-selector :--h h1;}.p{@media (--m){:--h{b:c}}@custom-media --(min-width:1pxcustom-selector :--h h1;})})}
```

## prints {"environment":{"browsers":["firefox 40"]},"transforms":{"shortenSelectors":false,"reorderDeclarations":false,"lowerUnsupported":false,"customMedia":true,"customSelectors":true},"mergeDistantRules":true,"mode":"minify"}: code

```
.p{@media (--m){:--h{b:c}}@custom-media --(min-width:1pxcustom-selector :--h h1;}.p{@media (--m){:--h{b:c}}@custom-media --(min-width:1pxcustom-selector :--h h1;})})}
```

## prints {"mode":"copy"}: code

```
.p{@media (--m){:--h{b:c}}@custom-media --(min-width:1pxcustom-selector :--h h1;}.p{@media (--m){:--h{b:c}}@custom-media --(min-width:1pxcustom-selector :--h h1;}
```
