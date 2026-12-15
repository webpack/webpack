## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,18] colon[18,19] dimension[19,22|19,20|20,22]integer right-curly-bracket[22,23] right-curly-bracket[23,24] right-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,31] colon[31,32] number[32,33]integer right-curly-bracket[33,34] at-keyword[34,40|35,40] whitespace[40,41] ident[41,42] left-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,55] right-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: AtRule[0,25] name="media" name[1,6] block[8,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,24] block[11,24]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="c"
      rules: QualifiedRule[12,23] block[14,23]
        prelude[0]: Delim[12,13] value="."
        prelude[1]: Ident[13,14] value="d"
        declarations: Declaration[15,22] name="top" name[15,18] value[19,22]
          value: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
  rules[1]: QualifiedRule[25,34] block[27,34]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,27] value="b"
    declarations: Declaration[28,33] name="top" name[28,31] value[32,33]
      value: Number[32,33] value=0 integer value[32,33]
  rules[2]: AtRule[34,57] name="media" name[35,40] block[42,57]
    prelude[0]: Whitespace[40,41] value=" "
    prelude[1]: Ident[41,42] value="x"
    rules: QualifiedRule[43,56] block[45,56]
      prelude[0]: Delim[43,44] value="."
      prelude[1]: Ident[44,45] value="a"
      declarations: Declaration[46,55] name="color" name[46,51] value[52,55]
        value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
@media x {
  .c {
    .d {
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
@media x{.c{.d{top:1px}}}.b{top:0}@media x{.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media x{.c{.d{top:1px}}}.b{top:0}@media x{.a{color:red}}
```
