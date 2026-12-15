## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,47] colon[47,48] dimension[48,51|48,49|49,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] right-curly-bracket[53,54] delim[54,55] ident[55,56] left-curly-bracket[56,57] ident[57,60] colon[60,61] number[61,62]integer right-curly-bracket[62,63] at-keyword[63,69|64,69] whitespace[69,70] ident[70,71] left-curly-bracket[71,72] delim[72,73] ident[73,74] left-curly-bracket[74,75] ident[75,80] colon[80,81] ident[81,84] right-curly-bracket[84,85] right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,54] name="media" name[24,29] block[31,54]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="x"
    rules: AtRule[32,53] name="media" name[33,38] block[40,53]
      prelude[0]: Whitespace[38,39] value=" "
      prelude[1]: Ident[39,40] value="y"
      rules: QualifiedRule[41,52] block[43,52]
        prelude[0]: Delim[41,42] value="."
        prelude[1]: Ident[42,43] value="c"
        declarations: Declaration[44,51] name="top" name[44,47] value[48,51]
          value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
  rules[2]: QualifiedRule[54,63] block[56,63]
    prelude[0]: Delim[54,55] value="."
    prelude[1]: Ident[55,56] value="b"
    declarations: Declaration[57,62] name="top" name[57,60] value[61,62]
      value: Number[61,62] value=0 integer value[61,62]
  rules[3]: AtRule[63,86] name="media" name[64,69] block[71,86]
    prelude[0]: Whitespace[69,70] value=" "
    prelude[1]: Ident[70,71] value="x"
    rules: QualifiedRule[72,85] block[74,85]
      prelude[0]: Delim[72,73] value="."
      prelude[1]: Ident[73,74] value="a"
      declarations: Declaration[75,84] name="color" name[75,80] value[81,84]
        value: Ident[81,84] value="red"
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a {
    color: red;
  }
}
@media x {
  @media y {
    .c {
      top: 1px;
    }
  }
}
.b {
  top: 0;
}
@media x {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{@media y{.c{top:1px}}}.b{top:0}@media x{.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}}@media x{@media y{.c{top:1px}}}.b{top:0}@media x{.a{color:red}}
```
