## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,25] whitespace[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] whitespace[29,30] at-keyword[30,36|31,36] whitespace[36,37] left-parenthesis[37,38] ident[38,39] right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,46] whitespace[46,47] left-curly-bracket[47,48] whitespace[48,49] ident[49,54] colon[54,55] whitespace[55,56] ident[56,59] whitespace[59,60] right-curly-bracket[60,61] whitespace[61,62] right-curly-bracket[62,63] whitespace[63,64] at-keyword[64,70|65,70] whitespace[70,71] ident[71,73] whitespace[73,74] left-parenthesis[74,75] ident[75,76] right-parenthesis[76,77] whitespace[77,78] left-curly-bracket[78,79] whitespace[79,80] ident[80,83] whitespace[83,84] left-curly-bracket[84,85] whitespace[85,86] ident[86,91] colon[91,92] whitespace[92,93] ident[93,96] whitespace[96,97] right-curly-bracket[97,98] whitespace[98,99] right-curly-bracket[99,100] whitespace[100,101] at-keyword[101,107|102,107] left-parenthesis[107,108] ident[108,109] right-parenthesis[109,110] ident[110,112] whitespace[112,113] left-parenthesis[113,114] ident[114,115] right-parenthesis[115,116] left-curly-bracket[116,117] whitespace[117,118] ident[118,121] whitespace[121,122] left-curly-bracket[122,123] whitespace[123,124] ident[124,129] colon[129,130] whitespace[130,131] ident[131,134] whitespace[134,135] right-curly-bracket[135,136] whitespace[136,137] right-curly-bracket[137,138] whitespace[138,139] at-keyword[139,145|140,145] whitespace[145,146] left-parenthesis[146,147] ident[147,148] delim[148,149] delim[149,150] right-parenthesis[150,151] whitespace[151,152] ident[152,154] whitespace[154,155] left-parenthesis[155,156] delim[156,157] ident[157,158] right-parenthesis[158,159] whitespace[159,160] left-curly-bracket[160,161] whitespace[161,162] ident[162,165] whitespace[165,166] left-curly-bracket[166,167] whitespace[167,168] ident[168,173] colon[173,174] whitespace[174,175] ident[175,178] whitespace[178,179] right-curly-bracket[179,180] whitespace[180,181] right-curly-bracket[181,182] whitespace[182,183] at-keyword[183,189|184,189] whitespace[189,190] left-parenthesis[190,191] ident[191,192] comma[192,193] ident[193,194] right-parenthesis[194,195] whitespace[195,196] ident[196,198] whitespace[198,199] left-parenthesis[199,200] ident[200,201] comma[201,202] ident[202,203] right-parenthesis[203,204] whitespace[204,205] left-curly-bracket[205,206] whitespace[206,207] ident[207,210] whitespace[210,211] left-curly-bracket[211,212] whitespace[212,213] ident[213,218] colon[218,219] whitespace[219,220] ident[220,223] whitespace[223,224] right-curly-bracket[224,225] whitespace[225,226] right-curly-bracket[226,227] whitespace[227,228] at-keyword[228,234|229,234] whitespace[234,235] ident[235,236] whitespace[236,237] left-curly-bracket[237,238] whitespace[238,239] ident[239,242] whitespace[242,243] left-curly-bracket[243,244] whitespace[244,245] ident[245,250] colon[250,251] whitespace[251,252] ident[252,255] whitespace[255,256] right-curly-bracket[256,257] whitespace[257,258] right-curly-bracket[258,259] whitespace[259,260] at-keyword[260,266|261,266] whitespace[266,267] ident[267,269] whitespace[269,270] ident[270,271] whitespace[271,272] left-curly-bracket[272,273] whitespace[273,274] ident[274,277] whitespace[277,278] left-curly-bracket[278,279] whitespace[279,280] ident[280,285] colon[285,286] whitespace[286,287] ident[287,290] whitespace[290,291] right-curly-bracket[291,292] whitespace[292,293] right-curly-bracket[293,294] whitespace[294,295] at-keyword[295,301|296,301] whitespace[301,302] left-parenthesis[302,303] ident[303,304] right-parenthesis[304,305] whitespace[305,306] ident[306,308] whitespace[308,309] ident[309,310] whitespace[310,311] left-curly-bracket[311,312] whitespace[312,313] ident[313,316] whitespace[316,317] left-curly-bracket[317,318] whitespace[318,319] ident[319,324] colon[324,325] whitespace[325,326] ident[326,329] whitespace[329,330] right-curly-bracket[330,331] whitespace[331,332] right-curly-bracket[332,333] whitespace[333,334] end=334
```

## parses: tree

```
Stylesheet[0,334]
  rules[0]: AtRule[0,29] name="scope" name[1,6] block[7,29]
    prelude: Whitespace[6,7] value=" "
    rules: QualifiedRule[9,27] block[13,27]
      prelude[0]: Ident[9,12] value="div"
      prelude[1]: Whitespace[12,13] value=" "
      declarations: Declaration[15,26] name="color" name[15,20] value[22,25]
        value: Ident[22,25] value="red"
  rules[1]: AtRule[30,63] name="scope" name[31,36] block[41,63]
    prelude[0]: Whitespace[36,37] value=" "
    prelude[1]: SimpleBlock[37,40] value="("
      value: Ident[38,39] value="a"
    prelude[2]: Whitespace[40,41] value=" "
    rules: QualifiedRule[43,61] block[47,61]
      prelude[0]: Ident[43,46] value="div"
      prelude[1]: Whitespace[46,47] value=" "
      declarations: Declaration[49,60] name="color" name[49,54] value[56,59]
        value: Ident[56,59] value="red"
  rules[2]: AtRule[64,100] name="scope" name[65,70] block[78,100]
    prelude[0]: Whitespace[70,71] value=" "
    prelude[1]: Ident[71,73] value="to"
    prelude[2]: Whitespace[73,74] value=" "
    prelude[3]: SimpleBlock[74,77] value="("
      value: Ident[75,76] value="a"
    prelude[4]: Whitespace[77,78] value=" "
    rules: QualifiedRule[80,98] block[84,98]
      prelude[0]: Ident[80,83] value="div"
      prelude[1]: Whitespace[83,84] value=" "
      declarations: Declaration[86,97] name="color" name[86,91] value[93,96]
        value: Ident[93,96] value="red"
  rules[3]: AtRule[101,138] name="scope" name[102,107] block[116,138]
    prelude[0]: SimpleBlock[107,110] value="("
      value: Ident[108,109] value="a"
    prelude[1]: Ident[110,112] value="to"
    prelude[2]: Whitespace[112,113] value=" "
    prelude[3]: SimpleBlock[113,116] value="("
      value: Ident[114,115] value="b"
    rules: QualifiedRule[118,136] block[122,136]
      prelude[0]: Ident[118,121] value="div"
      prelude[1]: Whitespace[121,122] value=" "
      declarations: Declaration[124,135] name="color" name[124,129] value[131,134]
        value: Ident[131,134] value="red"
  rules[4]: AtRule[139,182] name="scope" name[140,145] block[160,182]
    prelude[0]: Whitespace[145,146] value=" "
    prelude[1]: SimpleBlock[146,151] value="("
      value[0]: Ident[147,148] value="a"
      value[1]: Delim[148,149] value=">"
      value[2]: Delim[149,150] value="*"
    prelude[2]: Whitespace[151,152] value=" "
    prelude[3]: Ident[152,154] value="to"
    prelude[4]: Whitespace[154,155] value=" "
    prelude[5]: SimpleBlock[155,159] value="("
      value[0]: Delim[156,157] value="~"
      value[1]: Ident[157,158] value="b"
    prelude[6]: Whitespace[159,160] value=" "
    rules: QualifiedRule[162,180] block[166,180]
      prelude[0]: Ident[162,165] value="div"
      prelude[1]: Whitespace[165,166] value=" "
      declarations: Declaration[168,179] name="color" name[168,173] value[175,178]
        value: Ident[175,178] value="red"
  rules[5]: AtRule[183,227] name="scope" name[184,189] block[205,227]
    prelude[0]: Whitespace[189,190] value=" "
    prelude[1]: SimpleBlock[190,195] value="("
      value[0]: Ident[191,192] value="a"
      value[1]: Comma[192,193] value=","
      value[2]: Ident[193,194] value="b"
    prelude[2]: Whitespace[195,196] value=" "
    prelude[3]: Ident[196,198] value="to"
    prelude[4]: Whitespace[198,199] value=" "
    prelude[5]: SimpleBlock[199,204] value="("
      value[0]: Ident[200,201] value="c"
      value[1]: Comma[201,202] value=","
      value[2]: Ident[202,203] value="d"
    prelude[6]: Whitespace[204,205] value=" "
    rules: QualifiedRule[207,225] block[211,225]
      prelude[0]: Ident[207,210] value="div"
      prelude[1]: Whitespace[210,211] value=" "
      declarations: Declaration[213,224] name="color" name[213,218] value[220,223]
        value: Ident[220,223] value="red"
  rules[6]: AtRule[228,259] name="scope" name[229,234] block[237,259]
    prelude[0]: Whitespace[234,235] value=" "
    prelude[1]: Ident[235,236] value="a"
    prelude[2]: Whitespace[236,237] value=" "
    rules: QualifiedRule[239,257] block[243,257]
      prelude[0]: Ident[239,242] value="div"
      prelude[1]: Whitespace[242,243] value=" "
      declarations: Declaration[245,256] name="color" name[245,250] value[252,255]
        value: Ident[252,255] value="red"
  rules[7]: AtRule[260,294] name="scope" name[261,266] block[272,294]
    prelude[0]: Whitespace[266,267] value=" "
    prelude[1]: Ident[267,269] value="to"
    prelude[2]: Whitespace[269,270] value=" "
    prelude[3]: Ident[270,271] value="a"
    prelude[4]: Whitespace[271,272] value=" "
    rules: QualifiedRule[274,292] block[278,292]
      prelude[0]: Ident[274,277] value="div"
      prelude[1]: Whitespace[277,278] value=" "
      declarations: Declaration[280,291] name="color" name[280,285] value[287,290]
        value: Ident[287,290] value="red"
  rules[8]: AtRule[295,333] name="scope" name[296,301] block[311,333]
    prelude[0]: Whitespace[301,302] value=" "
    prelude[1]: SimpleBlock[302,305] value="("
      value: Ident[303,304] value="a"
    prelude[2]: Whitespace[305,306] value=" "
    prelude[3]: Ident[306,308] value="to"
    prelude[4]: Whitespace[308,309] value=" "
    prelude[5]: Ident[309,310] value="b"
    prelude[6]: Whitespace[310,311] value=" "
    rules: QualifiedRule[313,331] block[317,331]
      prelude[0]: Ident[313,316] value="div"
      prelude[1]: Whitespace[316,317] value=" "
      declarations: Declaration[319,330] name="color" name[319,324] value[326,329]
        value: Ident[326,329] value="red"
```

## prints {"mode":"beautify"}: code

```
@scope {
  div {
    color: red;
  }
}
@scope (a) {
  div {
    color: red;
  }
}
@scope to (a) {
  div {
    color: red;
  }
}
@scope (a)to (b) {
  div {
    color: red;
  }
}
@scope (a>*) to (~b) {
  div {
    color: red;
  }
}
@scope (a,b) to (c,d) {
  div {
    color: red;
  }
}
@scope a {
  div {
    color: red;
  }
}
@scope to a {
  div {
    color: red;
  }
}
@scope (a) to b {
  div {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@scope{div{color:red}}@scope(a){div{color:red}}@scope to (a){div{color:red}}@scope(a)to (b){div{color:red}}@scope(a>*) to (~b){div{color:red}}@scope(a,b) to (c,d){div{color:red}}@scope a{div{color:red}}@scope to a{div{color:red}}@scope(a) to b{div{color:red}}
```

## prints {"mode":"copy"}: code

```
@scope { div { color: red } }
@scope (a) { div { color: red } }
@scope to (a) { div { color: red } }
@scope(a)to (b){ div { color: red } }
@scope (a>*) to (~b) { div { color: red } }
@scope (a,b) to (c,d) { div { color: red } }
@scope a { div { color: red } }
@scope to a { div { color: red } }
@scope (a) to b { div { color: red } }

```
