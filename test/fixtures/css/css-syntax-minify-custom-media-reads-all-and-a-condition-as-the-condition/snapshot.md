## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,25] whitespace[25,26] left-parenthesis[26,27] ident[27,32] delim[32,33] delim[33,34] dimension[34,39|34,37|37,39]integer right-parenthesis[39,40] semicolon[40,41] at-keyword[41,54|42,54] whitespace[54,55] ident[55,60] whitespace[60,61] ident[61,64] semicolon[64,65] at-keyword[65,78|66,78] whitespace[78,79] ident[79,83] whitespace[83,84] ident[84,87] whitespace[87,88] ident[88,91] semicolon[91,92] at-keyword[92,98|93,98] whitespace[98,99] left-parenthesis[99,100] ident[100,103] right-parenthesis[103,104] whitespace[104,105] ident[105,107] whitespace[107,108] left-parenthesis[108,109] ident[109,114] right-parenthesis[114,115] left-curly-bracket[115,116] ident[116,117] left-curly-bracket[117,118] ident[118,121] colon[121,122] number[122,123]integer right-curly-bracket[123,124] right-curly-bracket[124,125] at-keyword[125,131|126,131] whitespace[131,132] ident[132,135] whitespace[135,136] left-parenthesis[136,137] ident[137,140] right-parenthesis[140,141] left-curly-bracket[141,142] ident[142,143] left-curly-bracket[143,144] ident[144,147] colon[147,148] dimension[148,151|148,149|149,151]integer right-curly-bracket[151,152] right-curly-bracket[152,153] at-keyword[153,159|154,159] whitespace[159,160] left-parenthesis[160,161] ident[161,166] right-parenthesis[166,167] whitespace[167,168] ident[168,171] whitespace[171,172] left-parenthesis[172,173] ident[173,178] right-parenthesis[178,179] left-curly-bracket[179,180] ident[180,181] left-curly-bracket[181,182] ident[182,185] colon[185,186] dimension[186,189|186,187|187,189]integer right-curly-bracket[189,190] right-curly-bracket[190,191] at-keyword[191,197|192,197] whitespace[197,198] left-parenthesis[198,199] ident[199,203] right-parenthesis[203,204] whitespace[204,205] ident[205,208] whitespace[208,209] left-parenthesis[209,210] ident[210,215] right-parenthesis[215,216] left-curly-bracket[216,217] ident[217,218] left-curly-bracket[218,219] ident[219,222] colon[222,223] dimension[223,226|223,224|224,226]integer right-curly-bracket[226,227] right-curly-bracket[227,228] at-keyword[228,234|229,234] whitespace[234,235] ident[235,240] whitespace[240,241] ident[241,244] whitespace[244,245] left-parenthesis[245,246] ident[246,249] right-parenthesis[249,250] left-curly-bracket[250,251] ident[251,252] left-curly-bracket[252,253] ident[253,256] colon[256,257] dimension[257,260|257,258|258,260]integer right-curly-bracket[260,261] right-curly-bracket[261,262] end=262
```

## parses: tree

```
Stylesheet[0,262]
  rules[0]: AtRule[0,40] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--n"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,21] value="all"
    prelude[4]: Whitespace[21,22] value=" "
    prelude[5]: Ident[22,25] value="and"
    prelude[6]: Whitespace[25,26] value=" "
    prelude[7]: SimpleBlock[26,40] value="("
      value[0]: Ident[27,32] value="width"
      value[1]: Delim[32,33] value=">"
      value[2]: Delim[33,34] value="="
      value[3]: Dimension[34,39] name="px" value=100 integer name[37,39] value[34,37]
  rules[1]: AtRule[41,64] name="custom-media" name[42,54]
    prelude[0]: Whitespace[54,55] value=" "
    prelude[1]: Ident[55,60] value="--all"
    prelude[2]: Whitespace[60,61] value=" "
    prelude[3]: Ident[61,64] value="all"
  rules[2]: AtRule[65,91] name="custom-media" name[66,78]
    prelude[0]: Whitespace[78,79] value=" "
    prelude[1]: Ident[79,83] value="--no"
    prelude[2]: Whitespace[83,84] value=" "
    prelude[3]: Ident[84,87] value="not"
    prelude[4]: Whitespace[87,88] value=" "
    prelude[5]: Ident[88,91] value="all"
  rules[3]: AtRule[92,125] name="media" name[93,98] block[115,125]
    prelude[0]: Whitespace[98,99] value=" "
    prelude[1]: SimpleBlock[99,104] value="("
      value: Ident[100,103] value="--n"
    prelude[2]: Whitespace[104,105] value=" "
    prelude[3]: Ident[105,107] value="or"
    prelude[4]: Whitespace[107,108] value=" "
    prelude[5]: SimpleBlock[108,115] value="("
      value: Ident[109,114] value="hover"
    rules: QualifiedRule[116,124] block[117,124]
      prelude: Ident[116,117] value="a"
      declarations: Declaration[118,123] name="top" name[118,121] value[122,123]
        value: Number[122,123] value=0 integer value[122,123]
  rules[4]: AtRule[125,153] name="media" name[126,131] block[141,153]
    prelude[0]: Whitespace[131,132] value=" "
    prelude[1]: Ident[132,135] value="not"
    prelude[2]: Whitespace[135,136] value=" "
    prelude[3]: SimpleBlock[136,141] value="("
      value: Ident[137,140] value="--n"
    rules: QualifiedRule[142,152] block[143,152]
      prelude: Ident[142,143] value="a"
      declarations: Declaration[144,151] name="top" name[144,147] value[148,151]
        value: Dimension[148,151] name="px" value=1 integer name[149,151] value[148,149]
  rules[5]: AtRule[153,191] name="media" name[154,159] block[179,191]
    prelude[0]: Whitespace[159,160] value=" "
    prelude[1]: SimpleBlock[160,167] value="("
      value: Ident[161,166] value="--all"
    prelude[2]: Whitespace[167,168] value=" "
    prelude[3]: Ident[168,171] value="and"
    prelude[4]: Whitespace[171,172] value=" "
    prelude[5]: SimpleBlock[172,179] value="("
      value: Ident[173,178] value="hover"
    rules: QualifiedRule[180,190] block[181,190]
      prelude: Ident[180,181] value="a"
      declarations: Declaration[182,189] name="top" name[182,185] value[186,189]
        value: Dimension[186,189] name="px" value=2 integer name[187,189] value[186,187]
  rules[6]: AtRule[191,228] name="media" name[192,197] block[216,228]
    prelude[0]: Whitespace[197,198] value=" "
    prelude[1]: SimpleBlock[198,204] value="("
      value: Ident[199,203] value="--no"
    prelude[2]: Whitespace[204,205] value=" "
    prelude[3]: Ident[205,208] value="and"
    prelude[4]: Whitespace[208,209] value=" "
    prelude[5]: SimpleBlock[209,216] value="("
      value: Ident[210,215] value="hover"
    rules: QualifiedRule[217,227] block[218,227]
      prelude: Ident[217,218] value="a"
      declarations: Declaration[219,226] name="top" name[219,222] value[223,226]
        value: Dimension[223,226] name="px" value=3 integer name[224,226] value[223,224]
  rules[7]: AtRule[228,262] name="media" name[229,234] block[250,262]
    prelude[0]: Whitespace[234,235] value=" "
    prelude[1]: Ident[235,240] value="print"
    prelude[2]: Whitespace[240,241] value=" "
    prelude[3]: Ident[241,244] value="and"
    prelude[4]: Whitespace[244,245] value=" "
    prelude[5]: SimpleBlock[245,250] value="("
      value: Ident[246,249] value="--n"
    rules: QualifiedRule[251,261] block[252,261]
      prelude: Ident[251,252] value="a"
      declarations: Declaration[253,260] name="top" name[253,256] value[257,260]
        value: Dimension[257,260] name="px" value=4 integer name[258,260] value[257,258]
```

## prints {"mode":"beautify"}: code

```
@custom-media --n all and (width>=100px);
@custom-media --all all;
@custom-media --no not all;
@media (--n) or (hover) {
  a {
    top: 0;
  }
}
@media not (--n) {
  a {
    top: 1px;
  }
}
@media (--all) and (hover) {
  a {
    top: 2px;
  }
}
@media (--no) and (hover) {
  a {
    top: 3px;
  }
}
@media print and (--n) {
  a {
    top: 4px;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --n (width>=100px);@custom-media --all all;@custom-media --no not all;@media (--n) or (hover){a{top:0}}@media not (--n){a{top:1px}}@media (--all) and (hover){a{top:2px}}@media (--no) and (hover){a{top:3px}}@media print and (--n){a{top:4px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@media (width>=100px) or (hover){a{top:0}}@media not (width>=100px){a{top:1px}}@media (hover){a{top:2px}}@media (--no) and (hover){a{top:3px}}@media print and (width>=100px){a{top:4px}}
```

## prints {"mode":"minify","transforms":{"customMedia":true,"customSelectors":true}}: code

```
@custom-media --n (width>=100px);@custom-media --all all;@custom-media --no not all;@media (width>=100px) or (hover){a{top:0}}@media not (width>=100px){a{top:1px}}@media (hover){a{top:2px}}@media (--no) and (hover){a{top:3px}}@media print and (width>=100px){a{top:4px}}
```

## prints {"mode":"copy"}: code

```
@custom-media --n all and (width>=100px);@custom-media --all all;@custom-media --no not all;@media (--n) or (hover){a{top:0}}@media not (--n){a{top:1px}}@media (--all) and (hover){a{top:2px}}@media (--no) and (hover){a{top:3px}}@media print and (--n){a{top:4px}}
```
