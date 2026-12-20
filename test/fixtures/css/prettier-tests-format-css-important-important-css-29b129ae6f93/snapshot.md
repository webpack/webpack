## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,8] ident[8,18] colon[18,19] whitespace[19,20] ident[20,24] whitespace[24,25] delim[25,26] ident[26,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,40] ident[40,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,46] ident[46,51] colon[51,52] delim[52,53] ident[53,62] semicolon[62,63] whitespace[63,66] ident[66,71] colon[71,72] whitespace[72,73] delim[73,74] ident[74,83] semicolon[83,84] whitespace[84,87] ident[87,92] colon[92,93] whitespace[93,103] delim[103,104] ident[104,113] semicolon[113,114] whitespace[114,117] ident[117,122] colon[122,123] semicolon[123,124] whitespace[124,127] ident[127,132] colon[132,133] whitespace[133,134] semicolon[134,135] whitespace[135,138] ident[138,143] colon[143,144] whitespace[144,154] semicolon[154,155] whitespace[155,158] ident[158,163] colon[163,164] ident[164,165] delim[165,166] ident[166,175] semicolon[175,176] whitespace[176,179] ident[179,184] colon[184,185] ident[185,186] whitespace[186,187] delim[187,188] ident[188,197] semicolon[197,198] whitespace[198,201] ident[201,206] colon[206,207] ident[207,208] whitespace[208,218] delim[218,219] ident[219,228] semicolon[228,229] whitespace[229,230] right-curly-bracket[230,231] whitespace[231,232] end=232
```

## parses: tree

```
Stylesheet[0,232]
  rules[0]: QualifiedRule[0,38] block[4,38]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    declarations: Declaration[8,35] name="max-height" important name[8,18] value[20,24]
      value: Ident[20,24] value="none"
  rules[1]: QualifiedRule[40,231] block[42,231]
    prelude[0]: Ident[40,41] value="a"
    prelude[1]: Whitespace[41,42] value=" "
    declarations[0]: Declaration[46,62] name="--x11" important name[46,51]
    declarations[1]: Declaration[66,83] name="--x12" important name[66,71]
    declarations[2]: Declaration[87,113] name="--x13" important name[87,92]
    declarations[3]: Declaration[117,123] name="--x21" name[117,122]
    declarations[4]: Declaration[127,134] name="--x22" name[127,132]
    declarations[5]: Declaration[138,154] name="--x23" name[138,143]
    declarations[6]: Declaration[158,175] name="--x31" important name[158,163] value[164,165]
      value: Ident[164,165] value="x"
    declarations[7]: Declaration[179,197] name="--x32" important name[179,184] value[185,186]
      value: Ident[185,186] value="x"
    declarations[8]: Declaration[201,228] name="--x33" important name[201,206] value[207,208]
      value: Ident[207,208] value="x"
```

## prints {"mode":"beautify"}: code

```
div {
  max-height: none !important;
}

a {
  --x11:!important;
  --x12: !important;
  --x13:          !important;
  --x21:;
  --x22: ;
  --x23:          ;
  --x31: x !important;
  --x32: x !important;
  --x33: x !important;
}

```

## prints {"mode":"minify"}: code

```
div{max-height:none!important}a{--x11:!important;--x12:!important;--x13:!important;--x21:;--x22:;--x23:;--x31:x!important;--x32:x!important;--x33:x!important}
```

## prints {"mode":"copy"}: code

```
div {
  max-height: none !important;
}

a {
  --x11:!important;
  --x12: !important;
  --x13:          !important;
  --x21:;
  --x22: ;
  --x23:          ;
  --x31:x!important;
  --x32:x !important;
  --x33:x          !important;
}

```
