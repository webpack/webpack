## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] right-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] delim[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,44] colon[44,45] number[45,46]integer right-curly-bracket[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,20] block[2,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,14] block[5,14]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="b"
      rules: QualifiedRule[6,13] block[8,13]
        prelude[0]: Delim[6,7] value="."
        prelude[1]: Ident[7,8] value="c"
        declarations: Declaration[9,12] name="q" name[9,10] value[11,12]
          value: Number[11,12] value=1 integer value[11,12]
    declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
  rules[1]: QualifiedRule[20,27] block[22,27]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,22] value="z"
    declarations: Declaration[23,26] name="t" name[23,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
  rules[2]: QualifiedRule[27,49] block[29,49]
    prelude[0]: Delim[27,28] value="."
    prelude[1]: Ident[28,29] value="a"
    rules: QualifiedRule[30,48] block[32,48]
      prelude[0]: Delim[30,31] value="."
      prelude[1]: Ident[31,32] value="b"
      rules[0]: QualifiedRule[33,40] block[35,40]
        prelude[0]: Delim[33,34] value="."
        prelude[1]: Ident[34,35] value="c"
        declarations: Declaration[36,39] name="q" name[36,37] value[38,39]
          value: Number[38,39] value=1 integer value[38,39]
      rules[1]: QualifiedRule[40,47] block[42,47]
        prelude[0]: Delim[40,41] value="."
        prelude[1]: Ident[41,42] value="d"
        declarations: Declaration[43,46] name="w" name[43,44] value[45,46]
          value: Number[45,46] value=1 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
.a {
  .b {
    .c {
      q: 1;
    }
  }
  top: 0;
}
.z {
  t: 0;
}
.a {
  .b {
    .c {
      q: 1;
    }
    .d {
      w: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.a{top:0}.z{t:0}.a{.b{.c{q:1}.d{w:1}}}
```

## prints {"mode":"copy"}: code

```
.a{.b{.c{q:1}}top:0}.z{t:0}.a{.b{.c{q:1}.d{w:1}}}
```
