## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] comma[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] ident[22,23] colon[23,24] number[24,25]integer semicolon[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="media" name[1,6] block[8,42]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,41] block[11,41]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="p"
      rules[0]: QualifiedRule[12,22] block[17,22]
        prelude[0]: Delim[12,13] value="."
        prelude[1]: Ident[13,14] value="a"
        prelude[2]: Comma[14,15] value=","
        prelude[3]: Delim[15,16] value="."
        prelude[4]: Ident[16,17] value="b"
        declarations: Declaration[18,21] name="q" name[18,19] value[20,21]
          value: Number[20,21] value=1 integer value[20,21]
      rules[1]: QualifiedRule[26,33] block[28,33]
        prelude[0]: Delim[26,27] value="."
        prelude[1]: Ident[27,28] value="a"
        declarations: Declaration[29,32] name="c" name[29,30] value[31,32]
          value: Number[31,32] value=2 integer value[31,32]
      rules[2]: QualifiedRule[33,40] block[35,40]
        prelude[0]: Delim[33,34] value="."
        prelude[1]: Ident[34,35] value="b"
        declarations: Declaration[36,39] name="c" name[36,37] value[38,39]
          value: Number[38,39] value=2 integer value[38,39]
      declarations: Declaration[22,25] name="k" name[22,23] value[24,25]
        value: Number[24,25] value=9 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
@media x {
  .p {
    .a,
    .b {
      q: 1;
    }
    k: 9;
    .a {
      c: 2;
    }
    .b {
      c: 2;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{.p{.a,.b{q:1}k:9;.a,.b{c:2}}}
```

## prints {"mode":"copy"}: code

```
@media x{.p{.a,.b{q:1}k:9;.a{c:2}.b{c:2}}}
```
