## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,29] colon[29,30] number[30,31]integer right-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] at-keyword[41,47|42,47] whitespace[47,48] ident[48,49] left-curly-bracket[49,50] delim[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,56] colon[56,57] dimension[57,60|57,58|58,60]integer right-curly-bracket[60,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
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
  rules[2]: AtRule[32,63] name="media" name[33,38] block[40,63]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,40] value="x"
    rules: AtRule[41,62] name="media" name[42,47] block[49,62]
      prelude[0]: Whitespace[47,48] value=" "
      prelude[1]: Ident[48,49] value="y"
      rules: QualifiedRule[50,61] block[52,61]
        prelude[0]: Delim[50,51] value="."
        prelude[1]: Ident[51,52] value="c"
        declarations: Declaration[53,60] name="top" name[53,56] value[57,60]
          value: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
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
  @media y {
    .c {
      top: 1px;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{.a{color:red}}.b{top:0}@media x{@media y{.c{top:1px}}}
```

## prints {"mode":"copy"}: code

```
@media x{.a{color:red}}.b{top:0}@media x{@media y{.c{top:1px}}}
```
