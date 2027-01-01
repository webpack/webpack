## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] delim[25,26] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] comma[32,33] ident[33,38] semicolon[38,39] at-keyword[39,52|40,52] whitespace[52,53] ident[53,58] whitespace[58,59] string[59,62|60,61] whitespace[62,63] ident[63,66] whitespace[66,67] url[67,73|71,72] semicolon[73,74] at-keyword[74,80|75,80] whitespace[80,81] left-parenthesis[81,82] ident[82,85] right-parenthesis[85,86] whitespace[86,87] ident[87,90] whitespace[90,91] left-parenthesis[91,92] ident[92,97] right-parenthesis[97,98] left-curly-bracket[98,99] ident[99,100] left-curly-bracket[100,101] ident[101,104] colon[104,105] number[105,106]integer right-curly-bracket[106,107] right-curly-bracket[107,108] ident[108,109] left-curly-bracket[109,110] ident[110,113] colon[113,114] number[114,115]integer right-curly-bracket[115,116] at-keyword[116,122|117,122] whitespace[122,123] left-parenthesis[123,124] ident[124,127] right-parenthesis[127,128] whitespace[128,129] ident[129,132] whitespace[132,133] left-parenthesis[133,134] ident[134,139] right-parenthesis[139,140] left-curly-bracket[140,141] ident[141,142] left-curly-bracket[142,143] ident[143,146] colon[146,147] dimension[147,150|147,148|148,150]integer right-curly-bracket[150,151] right-curly-bracket[151,152] ident[152,153] left-curly-bracket[153,154] ident[154,157] colon[157,158] number[158,159]integer right-curly-bracket[159,160] at-keyword[160,166|161,166] whitespace[166,167] left-parenthesis[167,168] ident[168,173] right-parenthesis[173,174] whitespace[174,175] ident[175,178] whitespace[178,179] left-parenthesis[179,180] ident[180,183] whitespace[183,184] left-parenthesis[184,185] ident[185,188] right-parenthesis[188,189] right-parenthesis[189,190] left-curly-bracket[190,191] ident[191,192] left-curly-bracket[192,193] ident[193,196] colon[196,197] dimension[197,200|197,198|198,200]integer right-curly-bracket[200,201] right-curly-bracket[201,202] ident[202,203] left-curly-bracket[203,204] ident[204,207] colon[207,208] number[208,209]integer right-curly-bracket[209,210] at-keyword[210,216|211,216] whitespace[216,217] left-parenthesis[217,218] ident[218,223] right-parenthesis[223,224] whitespace[224,225] ident[225,228] whitespace[228,229] left-parenthesis[229,230] ident[230,233] whitespace[233,234] left-parenthesis[234,235] ident[235,238] right-parenthesis[238,239] right-parenthesis[239,240] left-curly-bracket[240,241] ident[241,242] left-curly-bracket[242,243] ident[243,246] colon[246,247] dimension[247,250|247,248|248,250]integer right-curly-bracket[250,251] right-curly-bracket[251,252] end=252
```

## parses: tree

```
Stylesheet[0,252]
  rules[0]: AtRule[0,38] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--n"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,32] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Delim[25,26] value="="
      value[3]: Dimension[26,31] name="px" value=100 integer name[29,31] value[26,29]
    prelude[4]: Comma[32,33] value=","
    prelude[5]: Ident[33,38] value="print"
  rules[1]: AtRule[39,73] name="custom-media" name[40,52]
    prelude[0]: Whitespace[52,53] value=" "
    prelude[1]: Ident[53,58] value="--odd"
    prelude[2]: Whitespace[58,59] value=" "
    prelude[3]: String[59,62] value="a" value[60,61]
    prelude[4]: Whitespace[62,63] value=" "
    prelude[5]: Ident[63,66] value="and"
    prelude[6]: Whitespace[66,67] value=" "
    prelude[7]: Url[67,73] value="b" value[71,72]
  rules[2]: AtRule[74,108] name="media" name[75,80] block[98,108]
    prelude[0]: Whitespace[80,81] value=" "
    prelude[1]: SimpleBlock[81,86] value="("
      value: Ident[82,85] value="--n"
    prelude[2]: Whitespace[86,87] value=" "
    prelude[3]: Ident[87,90] value="and"
    prelude[4]: Whitespace[90,91] value=" "
    prelude[5]: SimpleBlock[91,98] value="("
      value: Ident[92,97] value="hover"
    rules: QualifiedRule[99,107] block[100,107]
      prelude: Ident[99,100] value="a"
      declarations: Declaration[101,106] name="top" name[101,104] value[105,106]
        value: Number[105,106] value=0 integer value[105,106]
  rules[3]: QualifiedRule[108,116] block[109,116]
    prelude: Ident[108,109] value="b"
    declarations: Declaration[110,115] name="top" name[110,113] value[114,115]
      value: Number[114,115] value=0 integer value[114,115]
  rules[4]: AtRule[116,152] name="media" name[117,122] block[140,152]
    prelude[0]: Whitespace[122,123] value=" "
    prelude[1]: SimpleBlock[123,128] value="("
      value: Ident[124,127] value="--n"
    prelude[2]: Whitespace[128,129] value=" "
    prelude[3]: Ident[129,132] value="and"
    prelude[4]: Whitespace[132,133] value=" "
    prelude[5]: SimpleBlock[133,140] value="("
      value: Ident[134,139] value="hover"
    rules: QualifiedRule[141,151] block[142,151]
      prelude: Ident[141,142] value="a"
      declarations: Declaration[143,150] name="top" name[143,146] value[147,150]
        value: Dimension[147,150] name="px" value=1 integer name[148,150] value[147,148]
  rules[5]: QualifiedRule[152,160] block[153,160]
    prelude: Ident[152,153] value="c"
    declarations: Declaration[154,159] name="top" name[154,157] value[158,159]
      value: Number[158,159] value=0 integer value[158,159]
  rules[6]: AtRule[160,202] name="media" name[161,166] block[190,202]
    prelude[0]: Whitespace[166,167] value=" "
    prelude[1]: SimpleBlock[167,174] value="("
      value: Ident[168,173] value="--odd"
    prelude[2]: Whitespace[174,175] value=" "
    prelude[3]: Ident[175,178] value="and"
    prelude[4]: Whitespace[178,179] value=" "
    prelude[5]: SimpleBlock[179,190] value="("
      value[0]: Ident[180,183] value="not"
      value[1]: Whitespace[183,184] value=" "
      value[2]: SimpleBlock[184,189] value="("
        value: Ident[185,188] value="--n"
    rules: QualifiedRule[191,201] block[192,201]
      prelude: Ident[191,192] value="a"
      declarations: Declaration[193,200] name="top" name[193,196] value[197,200]
        value: Dimension[197,200] name="px" value=2 integer name[198,200] value[197,198]
  rules[7]: QualifiedRule[202,210] block[203,210]
    prelude: Ident[202,203] value="d"
    declarations: Declaration[204,209] name="top" name[204,207] value[208,209]
      value: Number[208,209] value=0 integer value[208,209]
  rules[8]: AtRule[210,252] name="media" name[211,216] block[240,252]
    prelude[0]: Whitespace[216,217] value=" "
    prelude[1]: SimpleBlock[217,224] value="("
      value: Ident[218,223] value="--odd"
    prelude[2]: Whitespace[224,225] value=" "
    prelude[3]: Ident[225,228] value="and"
    prelude[4]: Whitespace[228,229] value=" "
    prelude[5]: SimpleBlock[229,240] value="("
      value[0]: Ident[230,233] value="not"
      value[1]: Whitespace[233,234] value=" "
      value[2]: SimpleBlock[234,239] value="("
        value: Ident[235,238] value="--n"
    rules: QualifiedRule[241,251] block[242,251]
      prelude: Ident[241,242] value="a"
      declarations: Declaration[243,250] name="top" name[243,246] value[247,250]
        value: Dimension[247,250] name="px" value=3 integer name[248,250] value[247,248]
```

## prints {"mode":"beautify"}: code

```
@custom-media --n (width>=100px), print;
@custom-media --odd "a" and url(b);
@media (--n) and (hover) {
  a {
    top: 0;
  }
}
b {
  top: 0;
}
@media (--n) and (hover) {
  a {
    top: 1px;
  }
}
c {
  top: 0;
}
@media (--odd) and (not (--n)) {
  a {
    top: 2px;
  }
}
d {
  top: 0;
}
@media (--odd) and (not (--n)) {
  a {
    top: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --n (width>=100px),print;@custom-media --odd "a" and url(b);@media (--n) and (hover){a{top:0}}b{top:0}@media (--n) and (hover){a{top:1px}}c,d{top:0}@media (--odd) and (not (--n)){a{top:3px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@media (width>=100px) and (hover),print and (hover){a{top:0}}b{top:0}@media (width>=100px) and (hover),print and (hover){a{top:1px}}c,d{top:0}@media (--odd) and (not (--n)){a{top:3px}}
```

## prints {"mode":"copy"}: code

```
@custom-media --n (width>=100px),print;@custom-media --odd "a" and url(b);@media (--n) and (hover){a{top:0}}b{top:0}@media (--n) and (hover){a{top:1px}}c{top:0}@media (--odd) and (not (--n)){a{top:2px}}d{top:0}@media (--odd) and (not (--n)){a{top:3px}}
```
