## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] dimension[17,20|17,18|18,20]integer right-curly-bracket[20,21] right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,28] colon[28,29] number[29,30]integer semicolon[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,22] block[4,22]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="x"
      declarations: Declaration[5,10] name="top" name[5,8] value[9,10]
        value: Number[9,10] value=0 integer value[9,10]
      rules: QualifiedRule[11,21] block[12,21]
        prelude: Ident[11,12] value="i"
        declarations: Declaration[13,20] name="top" name[13,16] value[17,20]
          value: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
    rules[1]: QualifiedRule[22,42] block[24,42]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="y"
      declarations: Declaration[25,30] name="top" name[25,28] value[29,30]
        value: Number[29,30] value=0 integer value[29,30]
      rules: QualifiedRule[31,41] block[32,41]
        prelude: Ident[31,32] value="i"
        declarations: Declaration[33,40] name="top" name[33,36] value[37,40]
          value: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
a {
  .x {
    top: 0;
    i {
      top: 1px;
    }
  }
  .y {
    top: 0;
    i {
      top: 1px;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{.x{top:0;i{top:1px}}.y{top:0;i{top:1px}}}
```

## prints {"mode":"copy"}: code

```
a{.x{top:0;i{top:1px}}.y{top:0;i{top:1px}}}
```
