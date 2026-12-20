## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] ident[25,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] delim[53,54] ident[54,55] left-curly-bracket[55,56] delim[56,57] ident[57,58] left-curly-bracket[58,59] ident[59,62] colon[62,63] number[63,64]integer right-curly-bracket[64,65] ident[65,68] colon[68,69] number[69,70]integer semicolon[70,71] delim[71,72] ident[72,73] left-curly-bracket[73,74] ident[74,77] colon[77,78] number[78,79]integer right-curly-bracket[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="t"
    rules: QualifiedRule[3,12] block[5,12]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="t"
      declarations: Declaration[6,11] name="top" name[6,9] value[10,11]
        value: Number[10,11] value=0 integer value[10,11]
  rules[1]: QualifiedRule[13,31] block[15,31]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="t"
    rules: QualifiedRule[16,25] block[18,25]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="t"
      declarations: Declaration[19,24] name="top" name[19,22] value[23,24]
        value: Number[23,24] value=0 integer value[23,24]
    declarations: Declaration[25,30] name="top" name[25,28] value[29,30]
      value: Number[29,30] value=0 integer value[29,30]
  rules[2]: QualifiedRule[31,53] block[33,53]
    prelude[0]: Delim[31,32] value="."
    prelude[1]: Ident[32,33] value="t"
    rules[0]: QualifiedRule[34,43] block[36,43]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,36] value="t"
      declarations: Declaration[37,42] name="top" name[37,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
    rules[1]: QualifiedRule[43,52] block[45,52]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,45] value="t"
      declarations: Declaration[46,51] name="top" name[46,49] value[50,51]
        value: Number[50,51] value=0 integer value[50,51]
  rules[3]: QualifiedRule[53,81] block[55,81]
    prelude[0]: Delim[53,54] value="."
    prelude[1]: Ident[54,55] value="t"
    rules[0]: QualifiedRule[56,65] block[58,65]
      prelude[0]: Delim[56,57] value="."
      prelude[1]: Ident[57,58] value="t"
      declarations: Declaration[59,64] name="top" name[59,62] value[63,64]
        value: Number[63,64] value=0 integer value[63,64]
    rules[1]: QualifiedRule[71,80] block[73,80]
      prelude[0]: Delim[71,72] value="."
      prelude[1]: Ident[72,73] value="t"
      declarations: Declaration[74,79] name="top" name[74,77] value[78,79]
        value: Number[78,79] value=0 integer value[78,79]
    declarations: Declaration[65,70] name="top" name[65,68] value[69,70]
      value: Number[69,70] value=0 integer value[69,70]
```

## prints {"mode":"beautify"}: code

```
.t {
  .t {
    top: 0;
  }
}
.t {
  .t {
    top: 0;
  }
  top: 0;
}
.t {
  .t {
    top: 0;
  }
  .t {
    top: 0;
  }
}
.t {
  .t {
    top: 0;
  }
  top: 0;
  .t {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.t{top:0;.t{top:0}}
```

## prints {"mode":"copy"}: code

```
.t{.t{top:0}}.t{.t{top:0}top:0}.t{.t{top:0}.t{top:0}}.t{.t{top:0}top:0;.t{top:0}}
```
