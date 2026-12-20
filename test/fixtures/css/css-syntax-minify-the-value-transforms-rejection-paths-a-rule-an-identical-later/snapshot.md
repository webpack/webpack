## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,16] colon[16,17] number[17,18]integer semicolon[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] colon[26,27] number[27,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] at-keyword[38,44|39,44] whitespace[44,45] ident[45,48] left-curly-bracket[48,49] delim[49,50] ident[50,51] left-curly-bracket[51,52] delim[52,53] ident[53,54] left-curly-bracket[54,55] ident[55,56] colon[56,57] number[57,58]integer right-curly-bracket[58,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: AtRule[0,31] name="media" name[1,6] block[10,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules: QualifiedRule[19,30] block[21,30]
      prelude[0]: Delim[19,20] value="."
      prelude[1]: Ident[20,21] value="b"
      rules: QualifiedRule[22,29] block[24,29]
        prelude[0]: Delim[22,23] value="."
        prelude[1]: Ident[23,24] value="c"
        declarations: Declaration[25,28] name="z" name[25,26] value[27,28]
          value: Number[27,28] value=1 integer value[27,28]
  rules[1]: QualifiedRule[31,38] block[33,38]
    prelude[0]: Delim[31,32] value="."
    prelude[1]: Ident[32,33] value="z"
    declarations: Declaration[34,37] name="q" name[34,35] value[36,37]
      value: Number[36,37] value=1 integer value[36,37]
  rules[2]: AtRule[38,61] name="media" name[39,44] block[48,61]
    prelude[0]: Whitespace[44,45] value=" "
    prelude[1]: Ident[45,48] value="all"
    rules: QualifiedRule[49,60] block[51,60]
      prelude[0]: Delim[49,50] value="."
      prelude[1]: Ident[50,51] value="b"
      rules: QualifiedRule[52,59] block[54,59]
        prelude[0]: Delim[52,53] value="."
        prelude[1]: Ident[53,54] value="c"
        declarations: Declaration[55,58] name="z" name[55,56] value[57,58]
          value: Number[57,58] value=1 integer value[57,58]
```

## parses: errors

```
warning[18,19]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
@media all {
  *zoom: 1;
  .b {
    .c {
      z: 1;
    }
  }
}
.z {
  q: 1;
}
@media all {
  .b {
    .c {
      z: 1;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{*zoom:1}.z{q:1}@media all{.b{.c{z:1}}}
```

## prints {"mode":"copy"}: code

```
@media all{*zoom:1;.b{.c{z:1}}}.z{q:1}@media all{.b{.c{z:1}}}
```
