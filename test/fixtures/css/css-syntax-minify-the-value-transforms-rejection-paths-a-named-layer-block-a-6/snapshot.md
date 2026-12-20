## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] right-curly-bracket[20,21] at-keyword[21,27|22,27] whitespace[27,28] ident[28,29] delim[29,30] ident[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] delim[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] right-curly-bracket[43,44] at-keyword[44,50|45,50] whitespace[50,51] ident[51,52] delim[52,53] ident[53,54] left-curly-bracket[54,55] delim[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,61] colon[61,62] number[62,63]integer right-curly-bracket[63,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: AtRule[0,21] name="layer" name[1,6] block[10,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="a"
    prelude[2]: Delim[8,9] value="."
    prelude[3]: Ident[9,10] value="b"
    rules: QualifiedRule[11,20] block[13,20]
      prelude[0]: Delim[11,12] value="."
      prelude[1]: Ident[12,13] value="x"
      declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
        value: Number[18,19] value=0 integer value[18,19]
  rules[1]: AtRule[21,44] name="layer" name[22,27] block[33,44]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: Ident[28,29] value="a"
    prelude[2]: Delim[29,30] value="."
    prelude[3]: Ident[30,31] value="b"
    prelude[4]: Delim[31,32] value="."
    prelude[5]: Ident[32,33] value="c"
    rules: QualifiedRule[34,43] block[36,43]
      prelude[0]: Delim[34,35] value="."
      prelude[1]: Ident[35,36] value="y"
      declarations: Declaration[37,42] name="top" name[37,40] value[41,42]
        value: Number[41,42] value=0 integer value[41,42]
  rules[2]: AtRule[44,65] name="layer" name[45,50] block[54,65]
    prelude[0]: Whitespace[50,51] value=" "
    prelude[1]: Ident[51,52] value="a"
    prelude[2]: Delim[52,53] value="."
    prelude[3]: Ident[53,54] value="b"
    rules: QualifiedRule[55,64] block[57,64]
      prelude[0]: Delim[55,56] value="."
      prelude[1]: Ident[56,57] value="z"
      declarations: Declaration[58,63] name="top" name[58,61] value[62,63]
        value: Number[62,63] value=0 integer value[62,63]
```

## prints {"mode":"beautify"}: code

```
@layer a.b {
  .x {
    top: 0;
  }
}
@layer a.b.c {
  .y {
    top: 0;
  }
}
@layer a.b {
  .z {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@layer a.b{.x,.z{top:0}}@layer a.b.c{.y{top:0}}
```

## prints {"mode":"copy"}: code

```
@layer a.b{.x{top:0}}@layer a.b.c{.y{top:0}}@layer a.b{.z{top:0}}
```
