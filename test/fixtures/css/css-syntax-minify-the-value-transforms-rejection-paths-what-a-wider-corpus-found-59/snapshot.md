## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] delim[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] at-keyword[42,48|43,48] whitespace[48,49] ident[49,50] left-curly-bracket[50,51] at-keyword[51,57|52,57] whitespace[57,58] ident[58,59] left-curly-bracket[59,60] delim[60,61] ident[61,62] left-curly-bracket[62,63] ident[63,66] colon[66,67] dimension[67,70|67,68|68,70]integer right-curly-bracket[70,71] right-curly-bracket[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: AtRule[0,33] name="media" name[1,6] block[8,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,22] block[11,22]
      prelude[0]: Delim[9,10] value="."
      prelude[1]: Ident[10,11] value="a"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
    rules[1]: AtRule[22,32] name="layer" name[23,28] block[30,32]
      prelude[0]: Whitespace[28,29] value=" "
      prelude[1]: Ident[29,30] value="y"
  rules[1]: QualifiedRule[33,42] block[35,42]
    prelude[0]: Delim[33,34] value="."
    prelude[1]: Ident[34,35] value="b"
    declarations: Declaration[36,41] name="top" name[36,39] value[40,41]
      value: Number[40,41] value=0 integer value[40,41]
  rules[2]: AtRule[42,73] name="media" name[43,48] block[50,73]
    prelude[0]: Whitespace[48,49] value=" "
    prelude[1]: Ident[49,50] value="x"
    rules: AtRule[51,72] name="layer" name[52,57] block[59,72]
      prelude[0]: Whitespace[57,58] value=" "
      prelude[1]: Ident[58,59] value="y"
      rules: QualifiedRule[60,71] block[62,71]
        prelude[0]: Delim[60,61] value="."
        prelude[1]: Ident[61,62] value="c"
        declarations: Declaration[63,70] name="top" name[63,66] value[67,70]
          value: Dimension[67,70] name="px" value=1 integer name[68,70] value[67,68]
```

## prints {"mode":"beautify"}: code

```
@media x {
  .a {
    color: red;
  }
  @layer y {
  }
}
.b {
  top: 0;
}
@media x {
  @layer y {
    .c {
      top: 1px;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{.a{color:red}@layer y{}}.b{top:0}@media x{@layer y{.c{top:1px}}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}@layer y{}}.b{top:0}@media x{@layer y{.c{top:1px}}}
```
