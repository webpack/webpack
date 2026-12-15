## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] delim[18,19] ident[19,20] left-curly-bracket[20,21] ident[21,24] colon[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] delim[29,30] ident[30,31] left-curly-bracket[31,32] ident[32,37] colon[37,38] ident[38,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: QualifiedRule[0,9] block[2,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,8] name="top" name[3,6] value[7,8]
      value: Number[7,8] value=0 integer value[7,8]
  rules[1]: AtRule[9,43] name="media" name[10,15] block[17,43]
    prelude[0]: Whitespace[15,16] value=" "
    prelude[1]: Ident[16,17] value="x"
    rules[0]: QualifiedRule[18,29] block[20,29]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,20] value="c"
      declarations: Declaration[21,28] name="top" name[21,24] value[25,28]
        value: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
    rules[1]: QualifiedRule[29,42] block[31,42]
      prelude[0]: Delim[29,30] value="."
      prelude[1]: Ident[30,31] value="a"
      declarations: Declaration[32,41] name="color" name[32,37] value[38,41]
        value: Ident[38,41] value="red"
```

## prints {"mode":"beautify"}: code

```
.b {
  top: 0;
}
@media x {
  .c {
    top: 1px;
  }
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
.b{top:0}@media x{.c{top:1px}.a{color:red}}
```
