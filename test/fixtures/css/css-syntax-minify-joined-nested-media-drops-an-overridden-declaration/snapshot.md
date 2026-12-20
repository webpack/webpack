## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] at-keyword[12,18|13,18] whitespace[18,19] left-parenthesis[19,20] ident[20,33] colon[33,34] ident[34,40] right-parenthesis[40,41] left-curly-bracket[41,42] ident[42,49] colon[49,50] dimension[50,53|50,51|51,53]integer whitespace[53,54] ident[54,59] whitespace[59,60] ident[60,71] semicolon[71,72] ident[72,86] colon[86,87] dimension[87,90|87,88|88,90]integer right-curly-bracket[90,91] at-keyword[91,97|92,97] whitespace[97,98] left-parenthesis[98,99] ident[99,112] colon[112,113] ident[113,119] right-parenthesis[119,120] left-curly-bracket[120,121] ident[121,135] colon[135,136] dimension[136,140|136,138|138,140]integer right-curly-bracket[140,141] right-curly-bracket[141,142] whitespace[142,143] ident[143,144] left-curly-bracket[144,145] at-keyword[145,151|146,151] whitespace[151,152] left-parenthesis[152,153] ident[153,154] right-parenthesis[154,155] left-curly-bracket[155,156] ident[156,157] colon[157,158] number[158,159]integer delim[159,160] ident[160,169] right-curly-bracket[169,170] at-keyword[170,176|171,176] whitespace[176,177] left-parenthesis[177,178] ident[178,179] right-parenthesis[179,180] left-curly-bracket[180,181] ident[181,182] colon[182,183] number[183,184]integer right-curly-bracket[184,185] right-curly-bracket[185,186] whitespace[186,187] ident[187,188] left-curly-bracket[188,189] at-keyword[189,195|190,195] whitespace[195,196] left-parenthesis[196,197] ident[197,198] right-parenthesis[198,199] left-curly-bracket[199,200] ident[200,201] colon[201,202] number[202,203]integer semicolon[203,204] ident[204,205] left-curly-bracket[205,206] ident[206,207] colon[207,208] number[208,209]integer right-curly-bracket[209,210] right-curly-bracket[210,211] at-keyword[211,217|212,217] whitespace[217,218] left-parenthesis[218,219] ident[219,220] right-parenthesis[220,221] left-curly-bracket[221,222] ident[222,223] colon[223,224] number[224,225]integer right-curly-bracket[225,226] right-curly-bracket[226,227] whitespace[227,228] end=228
```

## parses: tree

```
Stylesheet[0,228]
  rules[0]: QualifiedRule[0,142] block[1,142]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules[0]: AtRule[12,91] name="media" name[13,18] block[41,91]
      prelude[0]: Whitespace[18,19] value=" "
      prelude[1]: SimpleBlock[19,41] value="("
        value[0]: Ident[20,33] value="forced-colors"
        value[1]: Colon[33,34] value=":"
        value[2]: Ident[34,40] value="active"
      declarations[0]: Declaration[42,71] name="outline" name[42,49] value[50,71]
        value[0]: Dimension[50,53] name="px" value=2 integer name[51,53] value[50,51]
        value[1]: Whitespace[53,54] value=" "
        value[2]: Ident[54,59] value="solid"
        value[3]: Whitespace[59,60] value=" "
        value[4]: Ident[60,71] value="transparent"
      declarations[1]: Declaration[72,90] name="outline-offset" name[72,86] value[87,90]
        value: Dimension[87,90] name="px" value=2 integer name[88,90] value[87,88]
    rules[1]: AtRule[91,141] name="media" name[92,97] block[120,141]
      prelude[0]: Whitespace[97,98] value=" "
      prelude[1]: SimpleBlock[98,120] value="("
        value[0]: Ident[99,112] value="forced-colors"
        value[1]: Colon[112,113] value=":"
        value[2]: Ident[113,119] value="active"
      declarations: Declaration[121,140] name="outline-offset" name[121,135] value[136,140]
        value: Dimension[136,140] name="px" value=-2 integer name[138,140] value[136,138]
  rules[1]: QualifiedRule[143,186] block[144,186]
    prelude: Ident[143,144] value="b"
    rules[0]: AtRule[145,170] name="media" name[146,151] block[155,170]
      prelude[0]: Whitespace[151,152] value=" "
      prelude[1]: SimpleBlock[152,155] value="("
        value: Ident[153,154] value="x"
      declarations: Declaration[156,169] name="c" important name[156,157] value[158,159]
        value: Number[158,159] value=2 integer value[158,159]
    rules[1]: AtRule[170,185] name="media" name[171,176] block[180,185]
      prelude[0]: Whitespace[176,177] value=" "
      prelude[1]: SimpleBlock[177,180] value="("
        value: Ident[178,179] value="x"
      declarations: Declaration[181,184] name="c" name[181,182] value[183,184]
        value: Number[183,184] value=3 integer value[183,184]
  rules[2]: QualifiedRule[187,227] block[188,227]
    prelude: Ident[187,188] value="d"
    rules[0]: AtRule[189,211] name="media" name[190,195] block[199,211]
      prelude[0]: Whitespace[195,196] value=" "
      prelude[1]: SimpleBlock[196,199] value="("
        value: Ident[197,198] value="x"
      declarations: Declaration[200,203] name="c" name[200,201] value[202,203]
        value: Number[202,203] value=2 integer value[202,203]
      rules: QualifiedRule[204,210] block[205,210]
        prelude: Ident[204,205] value="e"
        declarations: Declaration[206,209] name="f" name[206,207] value[208,209]
          value: Number[208,209] value=1 integer value[208,209]
    rules[1]: AtRule[211,226] name="media" name[212,217] block[221,226]
      prelude[0]: Whitespace[217,218] value=" "
      prelude[1]: SimpleBlock[218,221] value="("
        value: Ident[219,220] value="x"
      declarations: Declaration[222,225] name="c" name[222,223] value[224,225]
        value: Number[224,225] value=3 integer value[224,225]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  @media (forced-colors: active) {
    outline: 2px solid transparent;
    outline-offset: 2px;
  }
  @media (forced-colors: active) {
    outline-offset: -2px;
  }
}
b {
  @media (x) {
    c: 2 !important;
  }
  @media (x) {
    c: 3;
  }
}
d {
  @media (x) {
    c: 2;
    e {
      f: 1;
    }
  }
  @media (x) {
    c: 3;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;@media (forced-colors:active){outline:2px solid#0000;outline-offset:-2px}}b{@media (x){c:2!important;c:3}}d{@media (x){c:2;e{f:1}c:3}}
```

## prints {"mode":"copy"}: code

```
a{color:red;@media (forced-colors:active){outline:2px solid transparent;outline-offset:2px}@media (forced-colors:active){outline-offset:-2px}}
b{@media (x){c:2!important}@media (x){c:3}}
d{@media (x){c:2;e{f:1}}@media (x){c:3}}

```
