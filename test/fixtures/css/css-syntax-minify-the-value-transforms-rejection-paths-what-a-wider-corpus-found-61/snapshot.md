## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] right-curly-bracket[29,30] right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,37] colon[37,38] number[38,39]integer right-curly-bracket[39,40] at-keyword[40,46|41,46] whitespace[46,47] ident[47,48] left-curly-bracket[48,49] delim[49,50] ident[50,51] left-curly-bracket[51,52] ident[52,57] colon[57,58] ident[58,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: AtRule[0,31] name="media" name[1,6] block[8,31]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: AtRule[9,30] name="media" name[10,15] block[17,30]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,17] value="y"
      rules: QualifiedRule[18,29] block[20,29]
        prelude[0]: Delim[18,19] value="."
        prelude[1]: Ident[19,20] value="c"
        declarations: Declaration[21,28] name="top" name[21,24] value[25,28]
          value: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
  rules[1]: QualifiedRule[31,40] block[33,40]
    prelude[0]: Delim[31,32] value="."
    prelude[1]: Ident[32,33] value="b"
    declarations: Declaration[34,39] name="top" name[34,37] value[38,39]
      value: Number[38,39] value=0 integer value[38,39]
  rules[2]: AtRule[40,63] name="media" name[41,46] block[48,63]
    prelude[0]: Whitespace[46,47] value=" "
    prelude[1]: Ident[47,48] value="x"
    rules: QualifiedRule[49,62] block[51,62]
      prelude[0]: Delim[49,50] value="."
      prelude[1]: Ident[50,51] value="a"
      declarations: Declaration[52,61] name="color" name[52,57] value[58,61]
        value: Ident[58,61] value="red"
```

## prints {"mode":"beautify"}: code

```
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
@media x{@media y{.c{top:1px}}}.b{top:0}@media x{.a{color:red}}
```
