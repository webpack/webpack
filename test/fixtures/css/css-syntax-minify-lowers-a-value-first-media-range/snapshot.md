## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] dimension[8,13|8,11|11,13]integer whitespace[13,14] delim[14,15] delim[15,16] whitespace[16,17] ident[17,22] right-parenthesis[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] whitespace[30,33] ident[33,38] colon[38,39] whitespace[39,40] ident[40,43] semicolon[43,44] whitespace[44,46] right-curly-bracket[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] at-keyword[50,56|51,56] whitespace[56,57] left-parenthesis[57,58] dimension[58,63|58,61|61,63]integer whitespace[63,64] delim[64,65] delim[65,66] whitespace[66,67] ident[67,72] right-parenthesis[72,73] whitespace[73,74] left-curly-bracket[74,75] whitespace[75,77] ident[77,78] whitespace[78,79] left-curly-bracket[79,80] whitespace[80,83] ident[83,88] colon[88,89] whitespace[89,90] ident[90,93] semicolon[93,94] whitespace[94,96] right-curly-bracket[96,97] whitespace[97,98] right-curly-bracket[98,99] whitespace[99,100] at-keyword[100,106|101,106] whitespace[106,107] left-parenthesis[107,108] dimension[108,113|108,109|109,113]integer whitespace[113,114] delim[114,115] delim[115,116] whitespace[116,117] ident[117,127] right-parenthesis[127,128] whitespace[128,129] left-curly-bracket[129,130] whitespace[130,132] ident[132,133] whitespace[133,134] left-curly-bracket[134,135] whitespace[135,138] ident[138,143] colon[143,144] whitespace[144,145] ident[145,148] semicolon[148,149] whitespace[149,151] right-curly-bracket[151,152] whitespace[152,153] right-curly-bracket[153,154] whitespace[154,155] at-keyword[155,161|156,161] whitespace[161,162] left-parenthesis[162,163] dimension[163,168|163,166|166,168]integer whitespace[168,169] delim[169,170] whitespace[170,171] ident[171,176] right-parenthesis[176,177] whitespace[177,178] left-curly-bracket[178,179] whitespace[179,181] ident[181,182] whitespace[182,183] left-curly-bracket[183,184] whitespace[184,187] ident[187,192] colon[192,193] whitespace[193,194] ident[194,197] semicolon[197,198] whitespace[198,200] right-curly-bracket[200,201] whitespace[201,202] right-curly-bracket[202,203] whitespace[203,204] end=204
```

## parses: tree

```
Stylesheet[0,204]
  rules[0]: AtRule[0,49] name="media" name[1,6] block[24,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Dimension[8,13] name="px" value=600 integer name[11,13] value[8,11]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value=">"
      value[3]: Delim[15,16] value="="
      value[4]: Whitespace[16,17] value=" "
      value[5]: Ident[17,22] value="width"
    prelude[2]: Whitespace[23,24] value=" "
    rules: QualifiedRule[27,47] block[29,47]
      prelude[0]: Ident[27,28] value="a"
      prelude[1]: Whitespace[28,29] value=" "
      declarations: Declaration[33,43] name="color" name[33,38] value[40,43]
        value: Ident[40,43] value="red"
  rules[1]: AtRule[50,99] name="media" name[51,56] block[74,99]
    prelude[0]: Whitespace[56,57] value=" "
    prelude[1]: SimpleBlock[57,73] value="("
      value[0]: Dimension[58,63] name="px" value=600 integer name[61,63] value[58,61]
      value[1]: Whitespace[63,64] value=" "
      value[2]: Delim[64,65] value="<"
      value[3]: Delim[65,66] value="="
      value[4]: Whitespace[66,67] value=" "
      value[5]: Ident[67,72] value="width"
    prelude[2]: Whitespace[73,74] value=" "
    rules: QualifiedRule[77,97] block[79,97]
      prelude[0]: Ident[77,78] value="b"
      prelude[1]: Whitespace[78,79] value=" "
      declarations: Declaration[83,93] name="color" name[83,88] value[90,93]
        value: Ident[90,93] value="red"
  rules[2]: AtRule[100,154] name="media" name[101,106] block[129,154]
    prelude[0]: Whitespace[106,107] value=" "
    prelude[1]: SimpleBlock[107,128] value="("
      value[0]: Dimension[108,113] name="dppx" value=2 integer name[109,113] value[108,109]
      value[1]: Whitespace[113,114] value=" "
      value[2]: Delim[114,115] value="<"
      value[3]: Delim[115,116] value="="
      value[4]: Whitespace[116,117] value=" "
      value[5]: Ident[117,127] value="resolution"
    prelude[2]: Whitespace[128,129] value=" "
    rules: QualifiedRule[132,152] block[134,152]
      prelude[0]: Ident[132,133] value="c"
      prelude[1]: Whitespace[133,134] value=" "
      declarations: Declaration[138,148] name="color" name[138,143] value[145,148]
        value: Ident[145,148] value="red"
  rules[3]: AtRule[155,203] name="media" name[156,161] block[178,203]
    prelude[0]: Whitespace[161,162] value=" "
    prelude[1]: SimpleBlock[162,177] value="("
      value[0]: Dimension[163,168] name="px" value=600 integer name[166,168] value[163,166]
      value[1]: Whitespace[168,169] value=" "
      value[2]: Delim[169,170] value="="
      value[3]: Whitespace[170,171] value=" "
      value[4]: Ident[171,176] value="width"
    prelude[2]: Whitespace[177,178] value=" "
    rules: QualifiedRule[181,201] block[183,201]
      prelude[0]: Ident[181,182] value="d"
      prelude[1]: Whitespace[182,183] value=" "
      declarations: Declaration[187,197] name="color" name[187,192] value[194,197]
        value: Ident[194,197] value="red"
```

## prints {"mode":"beautify"}: code

```
@media (600px >= width) {
  a {
    color: red;
  }
}
@media (600px <= width) {
  b {
    color: red;
  }
}
@media (2dppx <= resolution) {
  c {
    color: red;
  }
}
@media (600px = width) {
  d {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (600px>=width){a{color:red}}@media (600px<=width){b{color:red}}@media (2dppx<=resolution){c{color:red}}@media (600px=width){d{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80","safari 12"]}}: code

```
@media (max-width:600px){a{color:red}}@media (min-width:600px){b{color:red}}@media (min-resolution:2dppx){c{color:red}}@media (width:600px){d{color:red}}
```

## prints {"mode":"copy"}: code

```
@media (600px >= width) {
	a {
		color: red;
	}
}
@media (600px <= width) {
	b {
		color: red;
	}
}
@media (2dppx <= resolution) {
	c {
		color: red;
	}
}
@media (600px = width) {
	d {
		color: red;
	}
}

```
