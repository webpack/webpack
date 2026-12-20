## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,18|4,18] left-curly-bracket[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer right-curly-bracket[25,26] right-curly-bracket[26,27] ident[27,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] at-keyword[43,58|44,58] left-curly-bracket[58,59] delim[59,60] ident[60,61] left-curly-bracket[61,62] ident[62,63] colon[63,64] number[64,65]integer right-curly-bracket[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] ident[69,70] colon[70,71] number[71,72]integer right-curly-bracket[72,73] right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules[0]: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: AtRule[3,27] name="starting-style" name[4,18] block[18,27]
      rules: QualifiedRule[19,26] block[21,26]
        prelude[0]: Delim[19,20] value="."
        prelude[1]: Ident[20,21] value="a"
        declarations: Declaration[22,25] name="q" name[22,23] value[24,25]
          value: Number[24,25] value=1 integer value[24,25]
    declarations: Declaration[27,32] name="top" name[27,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
  rules[1]: QualifiedRule[33,40] block[35,40]
    prelude[0]: Delim[33,34] value="."
    prelude[1]: Ident[34,35] value="z"
    declarations: Declaration[36,39] name="t" name[36,37] value[38,39]
      value: Number[38,39] value=0 integer value[38,39]
  rules[2]: QualifiedRule[40,75] block[42,75]
    prelude[0]: Delim[40,41] value="."
    prelude[1]: Ident[41,42] value="p"
    rules: AtRule[43,74] name="starting-style" name[44,58] block[58,74]
      rules[0]: QualifiedRule[59,66] block[61,66]
        prelude[0]: Delim[59,60] value="."
        prelude[1]: Ident[60,61] value="a"
        declarations: Declaration[62,65] name="q" name[62,63] value[64,65]
          value: Number[64,65] value=1 integer value[64,65]
      rules[1]: QualifiedRule[66,73] block[68,73]
        prelude[0]: Delim[66,67] value="."
        prelude[1]: Ident[67,68] value="b"
        declarations: Declaration[69,72] name="w" name[69,70] value[71,72]
          value: Number[71,72] value=1 integer value[71,72]
```

## prints {"mode":"beautify"}: code

```
.p {
  @starting-style {
    .a {
      q: 1;
    }
  }
  top: 0;
}
.z {
  t: 0;
}
.p {
  @starting-style {
    .a {
      q: 1;
    }
    .b {
      w: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.p{top:0}.z{t:0}.p{@starting-style{.a{q:1}.b{w:1}}}
```

## prints {"mode":"copy"}: code

```
.p{@starting-style{.a{q:1}}top:0}.z{t:0}.p{@starting-style{.a{q:1}.b{w:1}}}
```
