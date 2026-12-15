## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] number[16,17]integer right-curly-bracket[17,18] delim[18,19] ident[19,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] delim[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] right-curly-bracket[34,35] at-keyword[35,41|36,41] whitespace[41,42] ident[42,45] left-curly-bracket[45,46] delim[46,47] ident[47,50] left-curly-bracket[50,51] ident[51,52] colon[52,53] number[53,54]integer right-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules[0]: AtRule[0,35] name="media" name[1,6] block[10,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,18] block[13,18]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="a"
      declarations: Declaration[14,17] name="c" name[14,15] value[16,17]
        value: Number[16,17] value=1 integer value[16,17]
    rules[1]: QualifiedRule[18,27] block[22,27]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,22] value="dup"
      declarations: Declaration[23,26] name="c" name[23,24] value[25,26]
        value: Number[25,26] value=9 integer value[25,26]
    rules[2]: QualifiedRule[27,34] block[29,34]
      prelude[0]: Delim[27,28] value="."
      prelude[1]: Ident[28,29] value="b"
      declarations: Declaration[30,33] name="c" name[30,31] value[32,33]
        value: Number[32,33] value=2 integer value[32,33]
  rules[1]: AtRule[35,56] name="media" name[36,41] block[45,56]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: Ident[42,45] value="all"
    rules: QualifiedRule[46,55] block[50,55]
      prelude[0]: Delim[46,47] value="."
      prelude[1]: Ident[47,50] value="dup"
      declarations: Declaration[51,54] name="c" name[51,52] value[53,54]
        value: Number[53,54] value=9 integer value[53,54]
```

## prints {"mode":"beautify"}: code

```
@media all {
  .a {
    c: 1;
  }
  .dup {
    c: 9;
  }
  .b {
    c: 2;
  }
}
@media all {
  .dup {
    c: 9;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{.a{c:1}.b{c:2}.dup{c:9}}
```

## prints {"mode":"copy"}: code

```
@media all{.a{c:1}.dup{c:9}.b{c:2}}@media all{.dup{c:9}}
```
