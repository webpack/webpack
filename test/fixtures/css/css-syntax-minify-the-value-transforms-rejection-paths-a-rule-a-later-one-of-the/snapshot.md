## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] dimension[17,20|17,18|18,20]integer right-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,32] colon[32,33] dimension[33,36|33,34|34,36]integer right-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] number[41,42]integer right-curly-bracket[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,48] colon[48,49] dimension[49,52|49,50|50,52]integer right-curly-bracket[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="media" name[1,6] block[10,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: QualifiedRule[11,21] block[12,21]
      prelude: Ident[11,12] value="a"
      declarations: Declaration[13,20] name="top" name[13,16] value[17,20]
        value: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
    rules[1]: QualifiedRule[21,27] block[22,27]
      prelude: Ident[21,22] value="b"
      declarations: Declaration[23,26] name="x" name[23,24] value[25,26]
        value: Number[25,26] value=1 integer value[25,26]
    rules[2]: QualifiedRule[27,37] block[28,37]
      prelude: Ident[27,28] value="a"
      declarations: Declaration[29,36] name="top" name[29,32] value[33,36]
        value: Dimension[33,36] name="px" value=2 integer name[34,36] value[33,34]
    rules[3]: QualifiedRule[37,43] block[38,43]
      prelude: Ident[37,38] value="c"
      declarations: Declaration[39,42] name="x" name[39,40] value[41,42]
        value: Number[41,42] value=1 integer value[41,42]
    rules[4]: QualifiedRule[43,53] block[44,53]
      prelude: Ident[43,44] value="a"
      declarations: Declaration[45,52] name="top" name[45,48] value[49,52]
        value: Dimension[49,52] name="px" value=3 integer name[50,52] value[49,50]
```

## prints {"mode":"beautify"}: code

```
@media all {
  a {
    top: 1px;
  }
  b {
    x: 1;
  }
  a {
    top: 2px;
  }
  c {
    x: 1;
  }
  a {
    top: 3px;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{b,c{x:1}a{top:3px}}
```

## prints {"mode":"copy"}: code

```
@media all{a{top:1px}b{x:1}a{top:2px}c{x:1}a{top:3px}}
```
