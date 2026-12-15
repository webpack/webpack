## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] right-curly-bracket[13,14] right-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer semicolon[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] delim[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,15] block[2,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,14] block[5,14]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="b"
      rules: QualifiedRule[6,13] block[8,13]
        prelude[0]: Delim[6,7] value="."
        prelude[1]: Ident[7,8] value="c"
        declarations: Declaration[9,12] name="d" name[9,10] value[11,12]
          value: Number[11,12] value=1 integer value[11,12]
  rules[1]: QualifiedRule[15,22] block[17,22]
    prelude[0]: Delim[15,16] value="."
    prelude[1]: Ident[16,17] value="z"
    declarations: Declaration[18,21] name="t" name[18,19] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
  rules[2]: QualifiedRule[22,41] block[24,41]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="a"
    declarations: Declaration[25,28] name="w" name[25,26] value[27,28]
      value: Number[27,28] value=2 integer value[27,28]
    rules: QualifiedRule[29,40] block[31,40]
      prelude[0]: Delim[29,30] value="."
      prelude[1]: Ident[30,31] value="b"
      rules: QualifiedRule[32,39] block[34,39]
        prelude[0]: Delim[32,33] value="."
        prelude[1]: Ident[33,34] value="c"
        declarations: Declaration[35,38] name="d" name[35,36] value[37,38]
          value: Number[37,38] value=1 integer value[37,38]
```

## prints {"mode":"beautify"}: code

```
.a {
  .b {
    .c {
      d: 1;
    }
  }
}
.z {
  t: 1;
}
.a {
  w: 2;
  .b {
    .c {
      d: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.z{t:1}.a{w:2;.b{.c{d:1}}}
```

## prints {"mode":"copy"}: code

```
.a{.b{.c{d:1}}}.z{t:1}.a{w:2;.b{.c{d:1}}}
```
