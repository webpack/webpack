## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,17|12,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] at-keyword[28,34|29,34] whitespace[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,38] colon[38,39] number[39,40]integer semicolon[40,41] ident[41,42] colon[42,43] number[43,44]integer right-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[10,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,28] name="layer" name[12,17] block[19,28]
      prelude[0]: Whitespace[17,18] value=" "
      prelude[1]: Ident[18,19] value="x"
      declarations[0]: Declaration[20,23] name="c" name[20,21] value[22,23]
        value: Number[22,23] value=1 integer value[22,23]
      declarations[1]: Declaration[24,27] name="d" name[24,25] value[26,27]
        value: Number[26,27] value=2 integer value[26,27]
    rules[1]: AtRule[28,45] name="layer" name[29,34] block[36,45]
      prelude[0]: Whitespace[34,35] value=" "
      prelude[1]: Ident[35,36] value="x"
      declarations[0]: Declaration[37,40] name="c" name[37,38] value[39,40]
        value: Number[39,40] value=1 integer value[39,40]
      declarations[1]: Declaration[41,44] name="d" name[41,42] value[43,44]
        value: Number[43,44] value=2 integer value[43,44]
```

## prints {"mode":"beautify"}: code

```
@media all {
  @layer x {
    c: 1;
    d: 2;
  }
  @layer x {
    c: 1;
    d: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer x{c:1;d:2}}
```

## prints {"mode":"copy"}: code

```
@media all{@layer x{c:1;d:2}@layer x{c:1;d:2}}
```
