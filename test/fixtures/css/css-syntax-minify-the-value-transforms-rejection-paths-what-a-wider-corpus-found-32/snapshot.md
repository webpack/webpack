## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] at-keyword[23,29|24,29] whitespace[29,30] ident[30,31] left-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,44] colon[44,45] number[45,46]integer semicolon[46,47] ident[47,51] colon[51,52] number[52,53]integer right-curly-bracket[53,54] right-curly-bracket[54,55] delim[55,56] ident[56,57] left-curly-bracket[57,58] ident[58,61] colon[61,62] number[62,63]integer right-curly-bracket[63,64] at-keyword[64,70|65,70] whitespace[70,71] ident[71,72] left-curly-bracket[72,73] delim[73,74] ident[74,75] left-curly-bracket[75,76] ident[76,81] colon[81,82] ident[82,85] right-curly-bracket[85,86] right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules[0]: AtRule[0,23] name="media" name[1,6] block[8,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
  rules[1]: AtRule[23,55] name="media" name[24,29] block[31,55]
    prelude[0]: Whitespace[29,30] value=" "
    prelude[1]: Ident[30,31] value="x"
    rules: AtRule[32,54] name="media" name[33,38] block[40,54]
      prelude[0]: Whitespace[38,39] value=" "
      prelude[1]: Ident[39,40] value="y"
      declarations[0]: Declaration[41,46] name="top" name[41,44] value[45,46]
        value: Number[45,46] value=0 integer value[45,46]
      declarations[1]: Declaration[47,53] name="left" name[47,51] value[52,53]
        value: Number[52,53] value=0 integer value[52,53]
  rules[2]: QualifiedRule[55,64] block[57,64]
    prelude[0]: Delim[55,56] value="."
    prelude[1]: Ident[56,57] value="b"
    declarations: Declaration[58,63] name="top" name[58,61] value[62,63]
      value: Number[62,63] value=0 integer value[62,63]
  rules[3]: AtRule[64,87] name="media" name[65,70] block[72,87]
    prelude[0]: Whitespace[70,71] value=" "
    prelude[1]: Ident[71,72] value="x"
    rules: QualifiedRule[73,86] block[75,86]
      prelude[0]: Delim[73,74] value="."
      prelude[1]: Ident[74,75] value="a"
      declarations: Declaration[76,85] name="color" name[76,81] value[82,85]
        value: Ident[82,85] value="red"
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
    top: 0;
    left: 0;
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
@media x{@media y{top:0;left:0}}.b{top:0}@media x{.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}}@media x{@media y{top:0;left:0}}.b{top:0}@media x{.a{color:red}}
```
