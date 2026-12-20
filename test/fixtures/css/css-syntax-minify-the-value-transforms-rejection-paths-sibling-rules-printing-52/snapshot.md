## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,18] colon[18,19] ident[19,20] right-curly-bracket[20,21] right-curly-bracket[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] ident[37,38] left-curly-bracket[38,39] ident[39,40] colon[40,41] dimension[41,44|41,42|42,44]integer right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: AtRule[0,22] name="media" name[1,6] block[8,22]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules[0]: QualifiedRule[9,15] block[10,15]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,14] name="t" name[11,12] value[13,14]
        value: Number[13,14] value=0 integer value[13,14]
    rules[1]: QualifiedRule[15,21] block[16,21]
      prelude: Ident[15,16] value="b"
      declarations: Declaration[17,20] name="c" name[17,18] value[19,20]
        value: Ident[19,20] value="d"
  rules[1]: AtRule[22,46] name="media" name[23,28] block[30,46]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,30] value="x"
    rules[0]: QualifiedRule[31,37] block[32,37]
      prelude: Ident[31,32] value="i"
      declarations: Declaration[33,36] name="c" name[33,34] value[35,36]
        value: Ident[35,36] value="d"
    rules[1]: QualifiedRule[37,45] block[38,45]
      prelude: Ident[37,38] value="j"
      declarations: Declaration[39,44] name="t" name[39,40] value[41,44]
        value: Dimension[41,44] name="px" value=1 integer name[42,44] value[41,42]
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    t: 0;
  }
  b {
    c: d;
  }
}
@media x {
  i {
    c: d;
  }
  j {
    t: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a{t:0}b,i{c:d}j{t:1px}}
```

## prints {"mode":"copy"}: code

```
@media x{a{t:0}b{c:d}}@media x{i{c:d}j{t:1px}}
```
