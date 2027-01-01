## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] ident[18,24] semicolon[24,25] at-keyword[25,38|26,38] whitespace[38,39] ident[39,42] whitespace[42,43] left-parenthesis[43,44] ident[44,49] delim[49,50] delim[50,51] dimension[51,56|51,54|54,56]integer right-parenthesis[56,57] whitespace[57,58] ident[58,61] whitespace[61,62] left-parenthesis[62,63] ident[63,68] right-parenthesis[68,69] semicolon[69,70] at-keyword[70,83|71,83] whitespace[83,84] ident[84,87] whitespace[87,88] ident[88,91] whitespace[91,92] left-parenthesis[92,93] ident[93,98] right-parenthesis[98,99] semicolon[99,100] at-keyword[100,106|101,106] whitespace[106,107] left-parenthesis[107,108] ident[108,111] right-parenthesis[111,112] whitespace[112,113] ident[113,116] whitespace[116,117] left-parenthesis[117,118] ident[118,121] right-parenthesis[121,122] whitespace[122,123] ident[123,126] whitespace[126,127] left-parenthesis[127,128] ident[128,131] right-parenthesis[131,132] left-curly-bracket[132,133] ident[133,134] left-curly-bracket[134,135] ident[135,138] colon[138,139] number[139,140]integer right-curly-bracket[140,141] right-curly-bracket[141,142] at-keyword[142,148|143,148] whitespace[148,149] left-parenthesis[149,150] ident[150,153] right-parenthesis[153,154] whitespace[154,155] ident[155,158] whitespace[158,159] left-parenthesis[159,160] ident[160,163] right-parenthesis[163,164] left-curly-bracket[164,165] ident[165,166] left-curly-bracket[166,167] ident[167,170] colon[170,171] dimension[171,174|171,172|172,174]integer right-curly-bracket[174,175] right-curly-bracket[175,176] at-keyword[176,182|177,182] whitespace[182,183] left-parenthesis[183,184] ident[184,187] right-parenthesis[187,188] whitespace[188,189] ident[189,191] whitespace[191,192] left-parenthesis[192,193] ident[193,196] right-parenthesis[196,197] left-curly-bracket[197,198] ident[198,199] left-curly-bracket[199,200] ident[200,203] colon[203,204] dimension[204,207|204,205|205,207]integer right-curly-bracket[207,208] right-curly-bracket[208,209] at-keyword[209,215|210,215] whitespace[215,216] left-parenthesis[216,217] ident[217,220] right-parenthesis[220,221] whitespace[221,222] ident[222,225] comment[225,229|227,227|225,227]/* left-parenthesis[229,230] ident[230,233] right-parenthesis[233,234] left-curly-bracket[234,235] ident[235,236] left-curly-bracket[236,237] ident[237,240] colon[240,241] dimension[241,244|241,242|242,244]integer right-curly-bracket[244,245] right-curly-bracket[245,246] at-keyword[246,252|247,252] whitespace[252,253] left-parenthesis[253,254] ident[254,257] right-parenthesis[257,258] whitespace[258,259] ident[259,262] whitespace[262,263] left-parenthesis[263,264] ident[264,267] right-parenthesis[267,268] whitespace[268,269] ident[269,271] whitespace[271,272] left-parenthesis[272,273] ident[273,276] right-parenthesis[276,277] left-curly-bracket[277,278] ident[278,279] left-curly-bracket[279,280] ident[280,283] colon[283,284] dimension[284,287|284,285|285,287]integer right-curly-bracket[287,288] right-curly-bracket[288,289] at-keyword[289,295|290,295] whitespace[295,296] ident[296,299] whitespace[299,300] left-parenthesis[300,301] ident[301,304] right-parenthesis[304,305] whitespace[305,306] ident[306,309] whitespace[309,310] left-parenthesis[310,311] ident[311,314] right-parenthesis[314,315] left-curly-bracket[315,316] ident[316,317] left-curly-bracket[317,318] ident[318,321] colon[321,322] dimension[322,325|322,323|323,325]integer right-curly-bracket[325,326] right-curly-bracket[326,327] at-keyword[327,333|328,333] whitespace[333,334] left-parenthesis[334,335] ident[335,338] right-parenthesis[338,339] whitespace[339,340] ident[340,343] whitespace[343,344] left-parenthesis[344,345] ident[345,348] right-parenthesis[348,349] left-curly-bracket[349,350] ident[350,351] left-curly-bracket[351,352] ident[352,355] colon[355,356] dimension[356,359|356,357|357,359]integer right-curly-bracket[359,360] right-curly-bracket[360,361] end=361
```

## parses: tree

```
Stylesheet[0,361]
  rules[0]: AtRule[0,24] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--t"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,24] value="screen"
  rules[1]: AtRule[25,69] name="custom-media" name[26,38]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,42] value="--n"
    prelude[2]: Whitespace[42,43] value=" "
    prelude[3]: SimpleBlock[43,57] value="("
      value[0]: Ident[44,49] value="width"
      value[1]: Delim[49,50] value=">"
      value[2]: Delim[50,51] value="="
      value[3]: Dimension[51,56] name="px" value=100 integer name[54,56] value[51,54]
    prelude[4]: Whitespace[57,58] value=" "
    prelude[5]: Ident[58,61] value="and"
    prelude[6]: Whitespace[61,62] value=" "
    prelude[7]: SimpleBlock[62,69] value="("
      value: Ident[63,68] value="hover"
  rules[2]: AtRule[70,99] name="custom-media" name[71,83]
    prelude[0]: Whitespace[83,84] value=" "
    prelude[1]: Ident[84,87] value="--z"
    prelude[2]: Whitespace[87,88] value=" "
    prelude[3]: Ident[88,91] value="not"
    prelude[4]: Whitespace[91,92] value=" "
    prelude[5]: SimpleBlock[92,99] value="("
      value: Ident[93,98] value="color"
  rules[3]: AtRule[100,142] name="media" name[101,106] block[132,142]
    prelude[0]: Whitespace[106,107] value=" "
    prelude[1]: SimpleBlock[107,112] value="("
      value: Ident[108,111] value="--t"
    prelude[2]: Whitespace[112,113] value=" "
    prelude[3]: Ident[113,116] value="and"
    prelude[4]: Whitespace[116,117] value=" "
    prelude[5]: SimpleBlock[117,122] value="("
      value: Ident[118,121] value="--n"
    prelude[6]: Whitespace[122,123] value=" "
    prelude[7]: Ident[123,126] value="and"
    prelude[8]: Whitespace[126,127] value=" "
    prelude[9]: SimpleBlock[127,132] value="("
      value: Ident[128,131] value="--t"
    rules: QualifiedRule[133,141] block[134,141]
      prelude: Ident[133,134] value="a"
      declarations: Declaration[135,140] name="top" name[135,138] value[139,140]
        value: Number[139,140] value=0 integer value[139,140]
  rules[4]: AtRule[142,176] name="media" name[143,148] block[164,176]
    prelude[0]: Whitespace[148,149] value=" "
    prelude[1]: SimpleBlock[149,154] value="("
      value: Ident[150,153] value="--n"
    prelude[2]: Whitespace[154,155] value=" "
    prelude[3]: Ident[155,158] value="and"
    prelude[4]: Whitespace[158,159] value=" "
    prelude[5]: SimpleBlock[159,164] value="("
      value: Ident[160,163] value="--n"
    rules: QualifiedRule[165,175] block[166,175]
      prelude: Ident[165,166] value="a"
      declarations: Declaration[167,174] name="top" name[167,170] value[171,174]
        value: Dimension[171,174] name="px" value=1 integer name[172,174] value[171,172]
  rules[5]: AtRule[176,209] name="media" name[177,182] block[197,209]
    prelude[0]: Whitespace[182,183] value=" "
    prelude[1]: SimpleBlock[183,188] value="("
      value: Ident[184,187] value="--n"
    prelude[2]: Whitespace[188,189] value=" "
    prelude[3]: Ident[189,191] value="or"
    prelude[4]: Whitespace[191,192] value=" "
    prelude[5]: SimpleBlock[192,197] value="("
      value: Ident[193,196] value="--n"
    rules: QualifiedRule[198,208] block[199,208]
      prelude: Ident[198,199] value="a"
      declarations: Declaration[200,207] name="top" name[200,203] value[204,207]
        value: Dimension[204,207] name="px" value=2 integer name[205,207] value[204,205]
  rules[6]: AtRule[209,246] name="media" name[210,215] block[234,246]
    prelude[0]: Whitespace[215,216] value=" "
    prelude[1]: SimpleBlock[216,221] value="("
      value: Ident[217,220] value="--n"
    prelude[2]: Whitespace[221,222] value=" "
    prelude[3]: Ident[222,225] value="and"
    prelude[4]: SimpleBlock[229,234] value="("
      value: Ident[230,233] value="--n"
    rules: QualifiedRule[235,245] block[236,245]
      prelude: Ident[235,236] value="a"
      declarations: Declaration[237,244] name="top" name[237,240] value[241,244]
        value: Dimension[241,244] name="px" value=3 integer name[242,244] value[241,242]
  rules[7]: AtRule[246,289] name="media" name[247,252] block[277,289]
    prelude[0]: Whitespace[252,253] value=" "
    prelude[1]: SimpleBlock[253,258] value="("
      value: Ident[254,257] value="--n"
    prelude[2]: Whitespace[258,259] value=" "
    prelude[3]: Ident[259,262] value="and"
    prelude[4]: Whitespace[262,263] value=" "
    prelude[5]: SimpleBlock[263,268] value="("
      value: Ident[264,267] value="--z"
    prelude[6]: Whitespace[268,269] value=" "
    prelude[7]: Ident[269,271] value="or"
    prelude[8]: Whitespace[271,272] value=" "
    prelude[9]: SimpleBlock[272,277] value="("
      value: Ident[273,276] value="--n"
    rules: QualifiedRule[278,288] block[279,288]
      prelude: Ident[278,279] value="a"
      declarations: Declaration[280,287] name="top" name[280,283] value[284,287]
        value: Dimension[284,287] name="px" value=4 integer name[285,287] value[284,285]
  rules[8]: AtRule[289,327] name="media" name[290,295] block[315,327]
    prelude[0]: Whitespace[295,296] value=" "
    prelude[1]: Ident[296,299] value="not"
    prelude[2]: Whitespace[299,300] value=" "
    prelude[3]: SimpleBlock[300,305] value="("
      value: Ident[301,304] value="--n"
    prelude[4]: Whitespace[305,306] value=" "
    prelude[5]: Ident[306,309] value="and"
    prelude[6]: Whitespace[309,310] value=" "
    prelude[7]: SimpleBlock[310,315] value="("
      value: Ident[311,314] value="--n"
    rules: QualifiedRule[316,326] block[317,326]
      prelude: Ident[316,317] value="a"
      declarations: Declaration[318,325] name="top" name[318,321] value[322,325]
        value: Dimension[322,325] name="px" value=5 integer name[323,325] value[322,323]
  rules[9]: AtRule[327,361] name="media" name[328,333] block[349,361]
    prelude[0]: Whitespace[333,334] value=" "
    prelude[1]: SimpleBlock[334,339] value="("
      value: Ident[335,338] value="--z"
    prelude[2]: Whitespace[339,340] value=" "
    prelude[3]: Ident[340,343] value="and"
    prelude[4]: Whitespace[343,344] value=" "
    prelude[5]: SimpleBlock[344,349] value="("
      value: Ident[345,348] value="--z"
    rules: QualifiedRule[350,360] block[351,360]
      prelude: Ident[350,351] value="a"
      declarations: Declaration[352,359] name="top" name[352,355] value[356,359]
        value: Dimension[356,359] name="px" value=6 integer name[357,359] value[356,357]
```

## prints {"mode":"beautify"}: code

```
@custom-media --t screen;
@custom-media --n (width>=100px) and (hover);
@custom-media --z not (color);
@media (--t) and (--n) and (--t) {
  a {
    top: 0;
  }
}
@media (--n) and (--n) {
  a {
    top: 1px;
  }
}
@media (--n) or (--n) {
  a {
    top: 2px;
  }
}
@media (--n) and/**/(--n) {
  a {
    top: 3px;
  }
}
@media (--n) and (--z) or (--n) {
  a {
    top: 4px;
  }
}
@media not (--n) and (--n) {
  a {
    top: 5px;
  }
}
@media (--z) and (--z) {
  a {
    top: 6px;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --t screen;@custom-media --n (width>=100px) and (hover);@custom-media --z not (color);@media (--t) and (--n){a{top:0}}@media (--n){a{top:2px}}@media (--n) and/**/(--n){a{top:3px}}@media (--n) and (--z) or (--n){a{top:4px}}@media not (--n) and (--n){a{top:5px}}@media (--z){a{top:6px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@media screen and (width>=100px) and (hover){a{top:0}}@media (width>=100px) and (hover){a{top:2px}}@media (width>=100px) and (hover) and/**/(width>=100px) and (hover){a{top:3px}}@media ((width>=100px) and (hover)) and (not (color)) or ((width>=100px) and (hover)){a{top:4px}}@media not ((width>=100px) and (hover)) and ((width>=100px) and (hover)){a{top:5px}}@media not (color){a{top:6px}}
```

## prints {"mode":"copy"}: code

```
@custom-media --t screen;@custom-media --n (width>=100px) and (hover);@custom-media --z not (color);@media (--t) and (--n) and (--t){a{top:0}}@media (--n) and (--n){a{top:1px}}@media (--n) or (--n){a{top:2px}}@media (--n) and/**/(--n){a{top:3px}}@media (--n) and (--z) or (--n){a{top:4px}}@media not (--n) and (--n){a{top:5px}}@media (--z) and (--z){a{top:6px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true,"shortenMediaQueries":false}}: code

```
@media screen and (width>=100px) and (hover){a{top:0}}@media (width>=100px) and (hover){a{top:2px}}@media (width>=100px) and (hover) and/**/(width>=100px) and (hover){a{top:3px}}@media ((width>=100px) and (hover)) and (not (color)) or ((width>=100px) and (hover)){a{top:4px}}@media not ((width>=100px) and (hover)) and ((width>=100px) and (hover)){a{top:5px}}@media not (color){a{top:6px}}
```
