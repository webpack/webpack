## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] delim[25,26] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] semicolon[32,33] at-keyword[33,46|34,46] whitespace[46,47] ident[47,50] whitespace[50,51] left-parenthesis[51,52] dimension[52,57|52,55|55,57]integer delim[57,58] delim[58,59] ident[59,64] delim[64,65] delim[65,66] dimension[66,71|66,69|69,71]integer right-parenthesis[71,72] semicolon[72,73] at-keyword[73,86|74,86] whitespace[86,87] ident[87,90] whitespace[90,91] left-parenthesis[91,92] ident[92,97] right-parenthesis[97,98] whitespace[98,99] ident[99,101] whitespace[101,102] left-parenthesis[102,103] ident[103,108] delim[108,109] delim[109,110] dimension[110,115|110,113|113,115]integer right-parenthesis[115,116] semicolon[116,117] at-keyword[117,123|118,123] whitespace[123,124] ident[124,127] whitespace[127,128] left-parenthesis[128,129] ident[129,132] right-parenthesis[132,133] left-curly-bracket[133,134] ident[134,135] left-curly-bracket[135,136] ident[136,139] colon[139,140] number[140,141]integer right-curly-bracket[141,142] right-curly-bracket[142,143] at-keyword[143,149|144,149] whitespace[149,150] left-parenthesis[150,151] ident[151,154] right-parenthesis[154,155] whitespace[155,156] ident[156,159] whitespace[159,160] left-parenthesis[160,161] ident[161,166] right-parenthesis[166,167] left-curly-bracket[167,168] ident[168,169] left-curly-bracket[169,170] ident[170,173] colon[173,174] dimension[174,177|174,175|175,177]integer right-curly-bracket[177,178] right-curly-bracket[178,179] at-keyword[179,185|180,185] whitespace[185,186] ident[186,189] whitespace[189,190] left-parenthesis[190,191] ident[191,194] right-parenthesis[194,195] left-curly-bracket[195,196] ident[196,197] left-curly-bracket[197,198] ident[198,201] colon[201,202] dimension[202,205|202,203|203,205]integer right-curly-bracket[205,206] right-curly-bracket[206,207] at-keyword[207,213|208,213] whitespace[213,214] left-parenthesis[214,215] ident[215,218] right-parenthesis[218,219] whitespace[219,220] ident[220,222] whitespace[222,223] left-parenthesis[223,224] ident[224,229] right-parenthesis[229,230] left-curly-bracket[230,231] ident[231,232] left-curly-bracket[232,233] ident[233,236] colon[236,237] dimension[237,240|237,238|238,240]integer right-curly-bracket[240,241] right-curly-bracket[241,242] at-keyword[242,252|243,252] whitespace[252,253] left-parenthesis[253,254] left-parenthesis[254,255] ident[255,260] delim[260,261] delim[261,262] dimension[262,267|262,265|265,267]integer right-parenthesis[267,268] whitespace[268,269] ident[269,271] whitespace[271,272] left-parenthesis[272,273] ident[273,279] delim[279,280] delim[280,281] dimension[281,284|281,282|282,284]integer right-parenthesis[284,285] right-parenthesis[285,286] left-curly-bracket[286,287] ident[287,288] left-curly-bracket[288,289] ident[289,292] colon[292,293] dimension[293,296|293,294|294,296]integer right-curly-bracket[296,297] right-curly-bracket[297,298] at-keyword[298,304|299,304] whitespace[304,305] left-parenthesis[305,306] left-parenthesis[306,307] ident[307,312] delim[312,313] delim[313,314] dimension[314,319|314,317|317,319]integer right-parenthesis[319,320] whitespace[320,321] ident[321,323] whitespace[323,324] left-parenthesis[324,325] ident[325,330] right-parenthesis[330,331] right-parenthesis[331,332] whitespace[332,333] ident[333,336] whitespace[336,337] left-parenthesis[337,338] ident[338,343] right-parenthesis[343,344] left-curly-bracket[344,345] ident[345,346] left-curly-bracket[346,347] ident[347,350] colon[350,351] dimension[351,354|351,352|352,354]integer right-curly-bracket[354,355] right-curly-bracket[355,356] end=356
```

## parses: tree

```
Stylesheet[0,356]
  rules[0]: AtRule[0,32] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--n"
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: SimpleBlock[18,32] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Delim[24,25] value=">"
      value[2]: Delim[25,26] value="="
      value[3]: Dimension[26,31] name="px" value=100 integer name[29,31] value[26,29]
  rules[1]: AtRule[33,72] name="custom-media" name[34,46]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Ident[47,50] value="--r"
    prelude[2]: Whitespace[50,51] value=" "
    prelude[3]: SimpleBlock[51,72] value="("
      value[0]: Dimension[52,57] name="px" value=100 integer name[55,57] value[52,55]
      value[1]: Delim[57,58] value="<"
      value[2]: Delim[58,59] value="="
      value[3]: Ident[59,64] value="width"
      value[4]: Delim[64,65] value="<"
      value[5]: Delim[65,66] value="="
      value[6]: Dimension[66,71] name="px" value=200 integer name[69,71] value[66,69]
  rules[2]: AtRule[73,116] name="custom-media" name[74,86]
    prelude[0]: Whitespace[86,87] value=" "
    prelude[1]: Ident[87,90] value="--d"
    prelude[2]: Whitespace[90,91] value=" "
    prelude[3]: SimpleBlock[91,98] value="("
      value: Ident[92,97] value="color"
    prelude[4]: Whitespace[98,99] value=" "
    prelude[5]: Ident[99,101] value="or"
    prelude[6]: Whitespace[101,102] value=" "
    prelude[7]: SimpleBlock[102,116] value="("
      value[0]: Ident[103,108] value="width"
      value[1]: Delim[108,109] value="<"
      value[2]: Delim[109,110] value="="
      value[3]: Dimension[110,115] name="px" value=300 integer name[113,115] value[110,113]
  rules[3]: AtRule[117,143] name="media" name[118,123] block[133,143]
    prelude[0]: Whitespace[123,124] value=" "
    prelude[1]: Ident[124,127] value="not"
    prelude[2]: Whitespace[127,128] value=" "
    prelude[3]: SimpleBlock[128,133] value="("
      value: Ident[129,132] value="--n"
    rules: QualifiedRule[134,142] block[135,142]
      prelude: Ident[134,135] value="a"
      declarations: Declaration[136,141] name="top" name[136,139] value[140,141]
        value: Number[140,141] value=0 integer value[140,141]
  rules[4]: AtRule[143,179] name="media" name[144,149] block[167,179]
    prelude[0]: Whitespace[149,150] value=" "
    prelude[1]: SimpleBlock[150,155] value="("
      value: Ident[151,154] value="--d"
    prelude[2]: Whitespace[155,156] value=" "
    prelude[3]: Ident[156,159] value="and"
    prelude[4]: Whitespace[159,160] value=" "
    prelude[5]: SimpleBlock[160,167] value="("
      value: Ident[161,166] value="hover"
    rules: QualifiedRule[168,178] block[169,178]
      prelude: Ident[168,169] value="a"
      declarations: Declaration[170,177] name="top" name[170,173] value[174,177]
        value: Dimension[174,177] name="px" value=1 integer name[175,177] value[174,175]
  rules[5]: AtRule[179,207] name="media" name[180,185] block[195,207]
    prelude[0]: Whitespace[185,186] value=" "
    prelude[1]: Ident[186,189] value="not"
    prelude[2]: Whitespace[189,190] value=" "
    prelude[3]: SimpleBlock[190,195] value="("
      value: Ident[191,194] value="--r"
    rules: QualifiedRule[196,206] block[197,206]
      prelude: Ident[196,197] value="a"
      declarations: Declaration[198,205] name="top" name[198,201] value[202,205]
        value: Dimension[202,205] name="px" value=2 integer name[203,205] value[202,203]
  rules[6]: AtRule[207,242] name="media" name[208,213] block[230,242]
    prelude[0]: Whitespace[213,214] value=" "
    prelude[1]: SimpleBlock[214,219] value="("
      value: Ident[215,218] value="--r"
    prelude[2]: Whitespace[219,220] value=" "
    prelude[3]: Ident[220,222] value="or"
    prelude[4]: Whitespace[222,223] value=" "
    prelude[5]: SimpleBlock[223,230] value="("
      value: Ident[224,229] value="hover"
    rules: QualifiedRule[231,241] block[232,241]
      prelude: Ident[231,232] value="a"
      declarations: Declaration[233,240] name="top" name[233,236] value[237,240]
        value: Dimension[237,240] name="px" value=3 integer name[238,240] value[237,238]
  rules[7]: AtRule[242,298] name="container" name[243,252] block[286,298]
    prelude[0]: Whitespace[252,253] value=" "
    prelude[1]: SimpleBlock[253,286] value="("
      value[0]: SimpleBlock[254,268] value="("
        value[0]: Ident[255,260] value="width"
        value[1]: Delim[260,261] value=">"
        value[2]: Delim[261,262] value="="
        value[3]: Dimension[262,267] name="px" value=100 integer name[265,267] value[262,265]
      value[1]: Whitespace[268,269] value=" "
      value[2]: Ident[269,271] value="or"
      value[3]: Whitespace[271,272] value=" "
      value[4]: SimpleBlock[272,285] value="("
        value[0]: Ident[273,279] value="height"
        value[1]: Delim[279,280] value=">"
        value[2]: Delim[280,281] value="="
        value[3]: Dimension[281,284] name="px" value=1 integer name[282,284] value[281,282]
    rules: QualifiedRule[287,297] block[288,297]
      prelude: Ident[287,288] value="a"
      declarations: Declaration[289,296] name="top" name[289,292] value[293,296]
        value: Dimension[293,296] name="px" value=4 integer name[294,296] value[293,294]
  rules[8]: AtRule[298,356] name="media" name[299,304] block[344,356]
    prelude[0]: Whitespace[304,305] value=" "
    prelude[1]: SimpleBlock[305,332] value="("
      value[0]: SimpleBlock[306,320] value="("
        value[0]: Ident[307,312] value="width"
        value[1]: Delim[312,313] value=">"
        value[2]: Delim[313,314] value="="
        value[3]: Dimension[314,319] name="px" value=100 integer name[317,319] value[314,317]
      value[1]: Whitespace[320,321] value=" "
      value[2]: Ident[321,323] value="or"
      value[3]: Whitespace[323,324] value=" "
      value[4]: SimpleBlock[324,331] value="("
        value: Ident[325,330] value="hover"
    prelude[2]: Whitespace[332,333] value=" "
    prelude[3]: Ident[333,336] value="and"
    prelude[4]: Whitespace[336,337] value=" "
    prelude[5]: SimpleBlock[337,344] value="("
      value: Ident[338,343] value="color"
    rules: QualifiedRule[345,355] block[346,355]
      prelude: Ident[345,346] value="a"
      declarations: Declaration[347,354] name="top" name[347,350] value[351,354]
        value: Dimension[351,354] name="px" value=5 integer name[352,354] value[351,352]
```

## prints {"mode":"beautify"}: code

```
@custom-media --n (width>=100px);
@custom-media --r (100px<=width<=200px);
@custom-media --d (color) or (width<=300px);
@media not (--n) {
  a {
    top: 0;
  }
}
@media (--d) and (hover) {
  a {
    top: 1px;
  }
}
@media not (--r) {
  a {
    top: 2px;
  }
}
@media (--r) or (hover) {
  a {
    top: 3px;
  }
}
@container ((width>=100px) or (height>=1px)) {
  a {
    top: 4px;
  }
}
@media ((width>=100px) or (hover)) and (color) {
  a {
    top: 5px;
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --n (width>=100px);@custom-media --r (100px<=width<=200px);@custom-media --d (color) or (width<=300px);@media not (--n){a{top:0}}@media (--d) and (hover){a{top:1px}}@media not (--r){a{top:2px}}@media (--r) or (hover){a{top:3px}}@container((width>=100px) or (height>=1px)){a{top:4px}}@media ((width>=100px) or (hover)) and (color){a{top:5px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
@media not (min-width:100px){a{top:0}}@media ((color) or (max-width:300px)) and (hover){a{top:1px}}@media not ((min-width:100px) and (max-width:200px)){a{top:2px}}@media ((min-width:100px) and (max-width:200px)) or (hover){a{top:3px}}@container((width>=100px) or (height>=1px)){a{top:4px}}@media ((min-width:100px) or (hover)) and (color){a{top:5px}}
```

## prints {"mode":"copy"}: code

```
@custom-media --n (width>=100px);@custom-media --r (100px<=width<=200px);@custom-media --d (color) or (width<=300px);@media not (--n){a{top:0}}@media (--d) and (hover){a{top:1px}}@media not (--r){a{top:2px}}@media (--r) or (hover){a{top:3px}}@container ((width>=100px) or (height>=1px)){a{top:4px}}@media ((width>=100px) or (hover)) and (color){a{top:5px}}
```
