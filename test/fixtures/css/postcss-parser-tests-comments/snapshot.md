## tokenizes: tokens

```
comment[0,24|2,22|0,2]/* whitespace[24,25] comment[25,29|27,27|25,27]/* whitespace[29,30] comment[30,35|32,33|30,32]/* whitespace[35,36] ident[36,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,46] comment[46,58|48,56|46,48]/* whitespace[58,63] ident[63,68] colon[68,69] whitespace[69,70] ident[70,75] semicolon[75,76] whitespace[76,81] comment[81,94|83,92|81,83]/* whitespace[94,99] ident[99,112] colon[112,113] whitespace[113,114] dimension[114,117|114,115|115,117]integer whitespace[117,118] delim[118,119] whitespace[119,120] dimension[120,123|120,121|121,123]integer whitespace[123,128] comment[128,137|130,135|128,130]/* whitespace[137,138] right-curly-bracket[138,139] whitespace[139,140] comment[140,147|142,145|140,142]/* whitespace[147,149] ident[149,150] whitespace[150,151] left-curly-bracket[151,152] whitespace[152,157] ident[157,162] colon[162,163] whitespace[163,164] ident[164,169] semicolon[169,170] whitespace[170,175] comment[175,182|177,180|175,177]/* whitespace[182,183] right-curly-bracket[183,184] whitespace[184,186] delim[186,187] ident[187,189] comment[189,193|191,191|189,191]/* ident[193,197] whitespace[197,198] left-curly-bracket[198,199] whitespace[199,202] ident[202,207] colon[207,208] whitespace[208,209] ident[209,212] comment[212,216|214,214|212,214]/* left-parenthesis[216,217] ident[217,225] right-parenthesis[225,226] semicolon[226,227] whitespace[227,230] ident[230,241] colon[241,242] whitespace[242,243] ident[243,253] comma[253,254] comment[254,258|256,256|254,256]/* ident[258,263] semicolon[263,264] whitespace[264,265] right-curly-bracket[265,266] whitespace[266,267] end=267
```

## parses: tree

```
Stylesheet[24,267]
  rules[0]: QualifiedRule[36,139] block[40,139]
    prelude[0]: Ident[36,39] value="div"
    prelude[1]: Whitespace[39,40] value=" "
    declarations[0]: Declaration[63,75] name="color" name[63,68] value[70,75]
      value: Ident[70,75] value="black"
    declarations[1]: Declaration[99,138] name="border-radius" name[99,112] value[114,123]
      value[0]: Dimension[114,117] name="px" value=3 integer name[115,117] value[114,115]
      value[1]: Whitespace[117,118] value=" "
      value[2]: Delim[118,119] value="/"
      value[3]: Whitespace[119,120] value=" "
      value[4]: Dimension[120,123] name="px" value=7 integer name[121,123] value[120,121]
  rules[1]: QualifiedRule[149,184] block[151,184]
    prelude[0]: Ident[149,150] value="a"
    prelude[1]: Whitespace[150,151] value=" "
    declarations: Declaration[157,169] name="color" name[157,162] value[164,169]
      value: Ident[164,169] value="black"
  rules[2]: QualifiedRule[186,266] block[198,266]
    prelude[0]: Delim[186,187] value="."
    prelude[1]: Ident[187,189] value="in"
    prelude[2]: Ident[193,197] value="side"
    prelude[3]: Whitespace[197,198] value=" "
    declarations[0]: Declaration[202,226] name="color" name[202,207] value[209,226]
      value[0]: Ident[209,212] value="var"
      value[1]: SimpleBlock[216,226] value="("
        value: Ident[217,225] value="--broken"
    declarations[1]: Declaration[230,263] name="font-family" name[230,241] value[243,263]
      value[0]: Ident[243,253] value="sans-serif"
      value[1]: Comma[253,254] value=","
      value[2]: Ident[258,263] value="serif"
```

## prints {"mode":"beautify"}: code

```
/* a { color: black } */
/**/
/* */
div {
  /* inside */
  color: black;
  /* between */
  border-radius: 3px / 7px /* end */;
}
/* b */

a {
  color: black;
  /* c */
}

.in/**/side {
  color: var/**/(--broken);
  font-family: sans-serif, /**/ serif;
}

```

## prints {"mode":"minify"}: code

```
div{color:#000;border-radius:3px/7px}a{color:#000}.in/**/side{color:var (--broken);font-family:sans-serif,serif}
```

## prints {"mode":"copy"}: code

```
/* a { color: black } */
/**/
/* */
div {
    /* inside */
    color: black;
    /* between */
    border-radius: 3px / 7px
    /* end */
}
/* b */

a {
    color: black;
    /* c */
}

.in/**/side {
  color: var/**/(--broken);
  font-family: sans-serif,/**/serif;
}

```
