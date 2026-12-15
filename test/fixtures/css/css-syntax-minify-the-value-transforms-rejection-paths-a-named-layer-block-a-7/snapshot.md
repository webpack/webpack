## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] right-curly-bracket[20,21] at-keyword[21,27|22,27] whitespace[27,28] ident[28,29] left-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,36] colon[36,37] number[37,38]integer right-curly-bracket[38,39] right-curly-bracket[39,40] at-keyword[40,46|41,46] whitespace[46,47] ident[47,48] delim[48,49] ident[49,50] left-curly-bracket[50,51] delim[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,57] colon[57,58] number[58,59]integer right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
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
  rules[1]: AtRule[21,40] name="layer" name[22,27] block[29,40]
    prelude[0]: Whitespace[27,28] value=" "
    prelude[1]: Ident[28,29] value="a"
    rules: QualifiedRule[30,39] block[32,39]
      prelude[0]: Delim[30,31] value="."
      prelude[1]: Ident[31,32] value="y"
      declarations: Declaration[33,38] name="top" name[33,36] value[37,38]
        value: Number[37,38] value=0 integer value[37,38]
  rules[2]: AtRule[40,61] name="layer" name[41,46] block[50,61]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Ident[47,48] value="a"
    prelude[2]: Delim[48,49] value="."
    prelude[3]: Ident[49,50] value="b"
    rules: QualifiedRule[51,60] block[53,60]
      prelude[0]: Delim[51,52] value="."
      prelude[1]: Ident[52,53] value="z"
      declarations: Declaration[54,59] name="top" name[54,57] value[58,59]
        value: Number[58,59] value=0 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
@layer a.b {
  .x {
    top: 0;
  }
}
@layer a {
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
@layer a.b{.x,.z{top:0}}@layer a{.y{top:0}}
```

## prints {"mode":"copy"}: code

```
@layer a.b{.x{top:0}}@layer a{.y{top:0}}@layer a.b{.z{top:0}}
```
