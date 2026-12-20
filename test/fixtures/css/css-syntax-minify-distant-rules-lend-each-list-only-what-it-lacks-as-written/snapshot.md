## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] number[10,11]integer semicolon[11,12] ident[12,19] colon[19,20] number[20,21]integer semicolon[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,38] colon[38,39] dimension[39,42|39,40|40,42]integer right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,52] colon[52,53] number[53,54]integer semicolon[54,55] ident[55,62] colon[62,63] number[63,64]integer semicolon[64,65] ident[65,70] colon[70,71] ident[71,74] right-curly-bracket[74,75] delim[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,81] colon[81,82] dimension[82,85|82,83|83,85]integer right-curly-bracket[85,86] delim[86,87] ident[87,88] left-curly-bracket[88,89] ident[89,95] colon[95,96] number[96,97]integer semicolon[97,98] ident[98,105] colon[105,106] number[106,107]integer semicolon[107,108] ident[108,113] colon[113,114] ident[114,117] right-curly-bracket[117,118] delim[118,119] ident[119,120] left-curly-bracket[120,121] ident[121,124] colon[124,125] dimension[125,128|125,126|126,128]integer right-curly-bracket[128,129] delim[129,130] ident[130,131] comma[131,132] delim[132,133] ident[133,134] left-curly-bracket[134,135] ident[135,141] colon[141,142] number[142,143]integer semicolon[143,144] ident[144,151] colon[151,152] number[152,153]integer semicolon[153,154] ident[154,159] colon[159,160] ident[160,163] right-curly-bracket[163,164] delim[164,165] ident[165,166] left-curly-bracket[166,167] ident[167,170] colon[170,171] dimension[171,174|171,172|172,174]integer right-curly-bracket[174,175] delim[175,176] ident[176,177] comma[177,178] delim[178,179] ident[179,180] left-curly-bracket[180,181] ident[181,187] colon[187,188] number[188,189]integer semicolon[189,190] ident[190,197] colon[197,198] number[198,199]integer semicolon[199,200] ident[200,205] colon[205,206] ident[206,209] right-curly-bracket[209,210] whitespace[210,211] end=211
```

## parses: tree

```
Stylesheet[0,211]
  rules[0]: QualifiedRule[0,32] block[2,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,11] name="margin" name[3,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
    declarations[1]: Declaration[12,21] name="padding" name[12,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
    declarations[2]: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
  rules[1]: QualifiedRule[32,43] block[34,43]
    prelude[0]: Delim[32,33] value="."
    prelude[1]: Ident[33,34] value="x"
    declarations: Declaration[35,42] name="top" name[35,38] value[39,42]
      value: Dimension[39,42] name="px" value=1 integer name[40,42] value[39,40]
  rules[2]: QualifiedRule[43,75] block[45,75]
    prelude[0]: Delim[43,44] value="."
    prelude[1]: Ident[44,45] value="b"
    declarations[0]: Declaration[46,54] name="margin" name[46,52] value[53,54]
      value: Number[53,54] value=0 integer value[53,54]
    declarations[1]: Declaration[55,64] name="padding" name[55,62] value[63,64]
      value: Number[63,64] value=0 integer value[63,64]
    declarations[2]: Declaration[65,74] name="color" name[65,70] value[71,74]
      value: Ident[71,74] value="red"
  rules[3]: QualifiedRule[75,86] block[77,86]
    prelude[0]: Delim[75,76] value="."
    prelude[1]: Ident[76,77] value="y"
    declarations: Declaration[78,85] name="top" name[78,81] value[82,85]
      value: Dimension[82,85] name="px" value=2 integer name[83,85] value[82,83]
  rules[4]: QualifiedRule[86,118] block[88,118]
    prelude[0]: Delim[86,87] value="."
    prelude[1]: Ident[87,88] value="c"
    declarations[0]: Declaration[89,97] name="margin" name[89,95] value[96,97]
      value: Number[96,97] value=0 integer value[96,97]
    declarations[1]: Declaration[98,107] name="padding" name[98,105] value[106,107]
      value: Number[106,107] value=0 integer value[106,107]
    declarations[2]: Declaration[108,117] name="color" name[108,113] value[114,117]
      value: Ident[114,117] value="red"
  rules[5]: QualifiedRule[118,129] block[120,129]
    prelude[0]: Delim[118,119] value="."
    prelude[1]: Ident[119,120] value="z"
    declarations: Declaration[121,128] name="top" name[121,124] value[125,128]
      value: Dimension[125,128] name="px" value=3 integer name[126,128] value[125,126]
  rules[6]: QualifiedRule[129,164] block[134,164]
    prelude[0]: Delim[129,130] value="."
    prelude[1]: Ident[130,131] value="a"
    prelude[2]: Comma[131,132] value=","
    prelude[3]: Delim[132,133] value="."
    prelude[4]: Ident[133,134] value="c"
    declarations[0]: Declaration[135,143] name="margin" name[135,141] value[142,143]
      value: Number[142,143] value=0 integer value[142,143]
    declarations[1]: Declaration[144,153] name="padding" name[144,151] value[152,153]
      value: Number[152,153] value=0 integer value[152,153]
    declarations[2]: Declaration[154,163] name="color" name[154,159] value[160,163]
      value: Ident[160,163] value="red"
  rules[7]: QualifiedRule[164,175] block[166,175]
    prelude[0]: Delim[164,165] value="."
    prelude[1]: Ident[165,166] value="w"
    declarations: Declaration[167,174] name="top" name[167,170] value[171,174]
      value: Dimension[171,174] name="px" value=4 integer name[172,174] value[171,172]
  rules[8]: QualifiedRule[175,210] block[180,210]
    prelude[0]: Delim[175,176] value="."
    prelude[1]: Ident[176,177] value="b"
    prelude[2]: Comma[177,178] value=","
    prelude[3]: Delim[178,179] value="."
    prelude[4]: Ident[179,180] value="c"
    declarations[0]: Declaration[181,189] name="margin" name[181,187] value[188,189]
      value: Number[188,189] value=0 integer value[188,189]
    declarations[1]: Declaration[190,199] name="padding" name[190,197] value[198,199]
      value: Number[198,199] value=0 integer value[198,199]
    declarations[2]: Declaration[200,209] name="color" name[200,205] value[206,209]
      value: Ident[206,209] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 0;
  padding: 0;
  color: red;
}
.x {
  top: 1px;
}
.b {
  margin: 0;
  padding: 0;
  color: red;
}
.y {
  top: 2px;
}
.c {
  margin: 0;
  padding: 0;
  color: red;
}
.z {
  top: 3px;
}
.a,
.c {
  margin: 0;
  padding: 0;
  color: red;
}
.w {
  top: 4px;
}
.b,
.c {
  margin: 0;
  padding: 0;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;margin:0;padding:0}.x{top:1px}.b{color:red;margin:0;padding:0}.y{top:2px}.c{color:red;margin:0;padding:0}.z{top:3px}.a,.c{color:red;margin:0;padding:0}.w{top:4px}.b,.c{color:red;margin:0;padding:0}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
.a,.b,.c{color:red;margin:0;padding:0}.x{top:1px}.y{top:2px}.z{top:3px}.w{top:4px}.b,.c{color:red;margin:0;padding:0}
```

## prints {"mode":"copy"}: code

```
.a{margin:0;padding:0;color:red}.x{top:1px}.b{margin:0;padding:0;color:red}.y{top:2px}.c{margin:0;padding:0;color:red}.z{top:3px}.a,.c{margin:0;padding:0;color:red}.w{top:4px}.b,.c{margin:0;padding:0;color:red}

```
