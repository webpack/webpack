## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] comma[11,12] whitespace[12,13] ident[13,18] semicolon[18,19] whitespace[19,21] at-keyword[21,27|22,27] whitespace[27,28] ident[28,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,37] ident[37,44] whitespace[44,45] delim[45,46] whitespace[46,47] colon[47,48] function[48,54|48,53] ident[54,56] comma[56,57] whitespace[57,58] ident[58,60] right-parenthesis[60,61] whitespace[61,62] left-curly-bracket[62,63] whitespace[63,68] ident[68,80] colon[80,81] whitespace[81,82] dimension[82,87|82,85|85,87]number semicolon[87,88] whitespace[88,91] right-curly-bracket[91,92] whitespace[92,93] right-curly-bracket[93,94] whitespace[94,96] at-keyword[96,105|97,105] whitespace[105,106] left-parenthesis[106,107] function[107,116|107,115] colon[116,117] function[117,120|117,119] delim[120,121] ident[121,122] comma[122,123] whitespace[123,124] delim[124,125] ident[125,126] right-parenthesis[126,127] right-parenthesis[127,128] right-parenthesis[128,129] whitespace[129,130] left-curly-bracket[130,131] whitespace[131,134] delim[134,135] ident[135,140] colon[140,141] colon[141,142] ident[142,147] whitespace[147,148] left-curly-bracket[148,149] whitespace[149,154] ident[154,161] colon[161,162] whitespace[162,163] string[163,174|164,173] semicolon[174,175] whitespace[175,178] right-curly-bracket[178,179] whitespace[179,180] right-curly-bracket[180,181] whitespace[181,182] end=182
```

## parses: tree

```
Stylesheet[0,182]
  rules[0]: AtRule[0,18] name="layer" name[1,6]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="base"
    prelude[2]: Comma[11,12] value=","
    prelude[3]: Whitespace[12,13] value=" "
    prelude[4]: Ident[13,18] value="theme"
  rules[1]: AtRule[21,94] name="layer" name[22,27] block[33,94]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: Ident[28,32] value="base"
    prelude[2]: Whitespace[32,33] value=" "
    rules: QualifiedRule[37,92] block[62,92]
      prelude[0]: Ident[37,44] value="article"
      prelude[1]: Whitespace[44,45] value=" "
      prelude[2]: Delim[45,46] value=">"
      prelude[3]: Whitespace[46,47] value=" "
      prelude[4]: Colon[47,48] value=":"
      prelude[5]: Function[48,61] name="where" name[48,53]
        value[0]: Ident[54,56] value="h1"
        value[1]: Comma[56,57] value=","
        value[2]: Whitespace[57,58] value=" "
        value[3]: Ident[58,60] value="h2"
      prelude[6]: Whitespace[61,62] value=" "
      declarations: Declaration[68,87] name="margin-block" name[68,80] value[82,87]
        value: Dimension[82,87] name="em" value=0.5 name[85,87] value[82,85]
  rules[2]: AtRule[96,181] name="supports" name[97,105] block[130,181]
    prelude[0]: Whitespace[105,106] value=" "
    prelude[1]: SimpleBlock[106,129] value="("
      value: Function[107,128] name="selector" name[107,115]
        value[0]: Colon[116,117] value=":"
        value[1]: Function[117,127] name="is" name[117,119]
          value[0]: Delim[120,121] value="."
          value[1]: Ident[121,122] value="a"
          value[2]: Comma[122,123] value=","
          value[3]: Whitespace[123,124] value=" "
          value[4]: Delim[124,125] value="."
          value[5]: Ident[125,126] value="b"
    prelude[2]: Whitespace[129,130] value=" "
    rules: QualifiedRule[134,179] block[148,179]
      prelude[0]: Delim[134,135] value="."
      prelude[1]: Ident[135,140] value="u+2d"
      prelude[2]: Colon[140,141] value=":"
      prelude[3]: Colon[141,142] value=":"
      prelude[4]: Ident[142,147] value="after"
      prelude[5]: Whitespace[147,148] value=" "
      declarations: Declaration[154,174] name="content" name[154,161] value[163,174]
        value: String[163,174] value="A\nB" value[164,173]
```

## prints {"mode":"beautify"}: code

```
@layer base, theme;
@layer base {
  article > :where(h1, h2) {
    margin-block: 0.5em;
  }
}
@supports (selector(:is(.a, .b))) {
  .u\+2d::after {
    content: "A\00000aB";
  }
}
```

## prints {"mode":"minify"}: code

```
@layer base,theme;@layer base{article>:where(h1,h2){margin-block:.5em}}@supports(selector(:is(.a,.b))){.u\+2d:after{content:"A\00000aB"}}
```

## prints {"mode":"copy"}: code

```
@layer base, theme;

@layer base {
  article > :where(h1, h2) {
    margin-block: 0.5em;
  }
}

@supports (selector(:is(.a, .b))) {
  .u\+2d::after {
    content: "A\00000aB";
  }
}

```
