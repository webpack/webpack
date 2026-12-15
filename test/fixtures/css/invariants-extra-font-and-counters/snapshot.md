## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,15] ident[15,26] colon[26,27] whitespace[27,28] string[28,44|29,43] semicolon[44,45] whitespace[45,48] ident[48,51] colon[51,52] whitespace[52,53] function[53,57|53,56] string[57,71|58,70] right-parenthesis[71,72] whitespace[72,73] function[73,80|73,79] string[80,87|81,86] right-parenthesis[87,88] semicolon[88,89] whitespace[89,92] ident[92,105] colon[105,106] whitespace[106,107] ident[107,108] number[108,111]integer dimension[111,114|111,113|113,114]integer comma[114,115] whitespace[115,116] ident[116,117] number[117,119]integer delim[119,120] delim[120,121] semicolon[121,122] whitespace[122,123] right-curly-bracket[123,124] whitespace[124,126] ident[126,128] whitespace[128,129] left-curly-bracket[129,130] whitespace[130,133] ident[133,146] colon[146,147] whitespace[147,148] ident[148,152] whitespace[152,153] number[153,154]integer semicolon[154,155] whitespace[155,156] right-curly-bracket[156,157] whitespace[157,159] ident[159,161] whitespace[161,162] delim[162,163] whitespace[163,164] ident[164,166] colon[166,167] colon[167,168] ident[168,174] whitespace[174,175] left-curly-bracket[175,176] whitespace[176,179] ident[179,196] colon[196,197] whitespace[197,198] ident[198,202] whitespace[202,203] number[203,204]integer semicolon[204,205] whitespace[205,208] ident[208,215] colon[215,216] whitespace[216,217] function[217,222|217,221] ident[222,232] right-parenthesis[232,233] whitespace[233,234] string[234,239|235,238] whitespace[239,240] function[240,248|240,247] ident[248,252] comma[252,253] whitespace[253,254] ident[254,274] right-parenthesis[274,275] semicolon[275,276] whitespace[276,277] right-curly-bracket[277,278] whitespace[278,279] end=279
```

## parses: tree

```
Stylesheet[0,279]
  rules[0]: AtRule[0,124] name="font-face" name[1,10] block[11,124]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[15,44] name="font-family" name[15,26] value[28,44]
      value: String[28,44] value="Invariant Sans" value[29,43]
    declarations[1]: Declaration[48,88] name="src" name[48,51] value[53,88]
      value[0]: Function[53,72] name="url" name[53,56]
        value: String[57,71] value="./font.woff2" value[58,70]
      value[1]: Whitespace[72,73] value=" "
      value[2]: Function[73,88] name="format" name[73,79]
        value: String[80,87] value="woff2" value[81,86]
    declarations[2]: Declaration[92,121] name="unicode-range" name[92,105] value[107,121]
      value[0]: Ident[107,108] value="U"
      value[1]: Number[108,111] value=0 integer value[108,111]
      value[2]: Dimension[111,114] name="F" value=-7 integer name[113,114] value[111,113]
      value[3]: Comma[114,115] value=","
      value[4]: Whitespace[115,116] value=" "
      value[5]: Ident[116,117] value="U"
      value[6]: Number[117,119] value=4 integer value[117,119]
      value[7]: Delim[119,120] value="?"
      value[8]: Delim[120,121] value="?"
  rules[1]: QualifiedRule[126,157] block[129,157]
    prelude[0]: Ident[126,128] value="ol"
    prelude[1]: Whitespace[128,129] value=" "
    declarations: Declaration[133,154] name="counter-reset" name[133,146] value[148,154]
      value[0]: Ident[148,152] value="item"
      value[1]: Whitespace[152,153] value=" "
      value[2]: Number[153,154] value=7 integer value[153,154]
  rules[2]: QualifiedRule[159,278] block[175,278]
    prelude[0]: Ident[159,161] value="ol"
    prelude[1]: Whitespace[161,162] value=" "
    prelude[2]: Delim[162,163] value=">"
    prelude[3]: Whitespace[163,164] value=" "
    prelude[4]: Ident[164,166] value="li"
    prelude[5]: Colon[166,167] value=":"
    prelude[6]: Colon[167,168] value=":"
    prelude[7]: Ident[168,174] value="before"
    prelude[8]: Whitespace[174,175] value=" "
    declarations[0]: Declaration[179,204] name="counter-increment" name[179,196] value[198,204]
      value[0]: Ident[198,202] value="item"
      value[1]: Whitespace[202,203] value=" "
      value[2]: Number[203,204] value=1 integer value[203,204]
    declarations[1]: Declaration[208,275] name="content" name[208,215] value[217,275]
      value[0]: Function[217,233] name="attr" name[217,221]
        value: Ident[222,232] value="data-label"
      value[1]: Whitespace[233,234] value=" "
      value[2]: String[234,239] value=" — " value[235,238]
      value[3]: Whitespace[239,240] value=" "
      value[4]: Function[240,275] name="counter" name[240,247]
        value[0]: Ident[248,252] value="item"
        value[1]: Comma[252,253] value=","
        value[2]: Whitespace[253,254] value=" "
        value[3]: Ident[254,274] value="decimal-leading-zero"
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: "Invariant Sans";
  src: url("./font.woff2") format("woff2");
  unicode-range: U+00-7F, U+4??;
}
ol {
  counter-reset: item 7;
}
ol > li::before {
  counter-increment: item 1;
  content: attr(data-label) " — " counter(item, decimal-leading-zero);
}
```

## prints {"mode":"minify"}: code

```
@font-face{font-family:Invariant Sans;src:url(./font.woff2)format("woff2");unicode-range:U+0-7F,U+4??}ol{counter-reset:item 7}ol>li:before{counter-increment:item 1;content:attr(data-label)" — "counter(item,decimal-leading-zero)}
```

## prints {"mode":"copy"}: code

```
@font-face {
  font-family: "Invariant Sans";
  src: url("./font.woff2") format("woff2");
  unicode-range: U+00-7F, U+4??;
}

ol {
  counter-reset: item 7;
}

ol > li::before {
  counter-increment: item 1;
  content: attr(data-label) " — " counter(item, decimal-leading-zero);
}

```
