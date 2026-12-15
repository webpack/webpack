## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,22] colon[22,23] number[23,24]integer right-curly-bracket[24,25] right-curly-bracket[25,26] at-keyword[26,32|27,32] whitespace[32,33] ident[33,36] left-curly-bracket[36,37] delim[37,38] ident[38,39] left-curly-bracket[39,40] ident[40,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,26] name="media" name[1,6] block[10,26]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,18] block[13,18]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="x"
      declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
        value: Number[16,17] value=1 integer value[16,17]
    rules[1]: QualifiedRule[18,25] block[20,25]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="y"
      declarations: Declaration[21,24] name="c" name[21,22] value[23,24]
        value: Number[23,24] value=2 integer value[23,24]
  rules[1]: AtRule[26,45] name="media" name[27,32] block[36,45]
    prelude[0]: Whitespace[32,33] value=" "
    prelude[1]: Ident[33,36] value="all"
    rules: QualifiedRule[37,44] block[39,44]
      prelude[0]: Delim[37,38] value="."
      prelude[1]: Ident[38,39] value="x"
      declarations: Declaration[40,43] name="c" name[40,41] value[42,43]
        value: Number[42,43] value=1 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
@media all {
  .x {
    c: 1;
  }
  .y {
    c: 2;
  }
}
@media all {
  .x {
    c: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{.y{c:2}.x{c:1}}
```

## prints {"mode":"copy"}: code

```
@media all{.x{c:1}.y{c:2}}@media all{.x{c:1}}
```
