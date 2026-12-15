## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] delim[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,47] colon[47,48] dimension[48,51|48,49|49,51]integer right-curly-bracket[51,52] right-curly-bracket[52,53] at-keyword[53,59|54,59] whitespace[59,60] ident[60,61] left-curly-bracket[61,62] delim[62,63] ident[63,64] left-curly-bracket[64,65] ident[65,70] colon[70,71] ident[71,74] right-curly-bracket[74,75] right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[23,32] block[25,32]
    prelude[0]: Delim[23,24] value="."
    prelude[1]: Ident[24,25] value="b"
    declarations: Declaration[26,31] name="top" name[26,29] value[30,31]
      value: Number[30,31] value=0 integer value[30,31]
  rules[2]: AtRule[32,53] name="media" name[33,38] block[40,53]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,40] value="x"
    rules: QualifiedRule[41,52] block[43,52]
      prelude[0]: Delim[41,42] value="."
      prelude[1]: Ident[42,43] value="c"
      declarations: Declaration[44,51] name="top" name[44,47] value[48,51]
        value: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
  rules[3]: AtRule[53,76] name="media" name[54,59] block[61,76]
    prelude[0]: Whitespace[59,60] value=" "
    prelude[1]: Ident[60,61] value="x"
    rules: QualifiedRule[62,75] block[64,75]
      prelude[0]: Delim[62,63] value="."
      prelude[1]: Ident[63,64] value="a"
      declarations: Declaration[65,74] name="color" name[65,70] value[71,74]
        value: Ident[71,74] value="red"
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a {
    color: red;
  }
}
.b {
  top: 0;
}
@media x {
  .c {
    top: 1px;
  }
}
@media x {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.b{top:0}@media x{.c{top:1px}.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}}.b{top:0}@media x{.c{top:1px}}@media x{.a{color:red}}
```
