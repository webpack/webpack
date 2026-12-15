## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] at-keyword[27,33|28,33] whitespace[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,41] colon[41,42] number[42,43]integer right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules[0]: AtRule[0,18] name="media" name[1,6] block[8,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,17] block[10,17]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,16] name="top" name[11,14] value[15,16]
        value: Number[15,16] value=0 integer value[15,16]
  rules[1]: QualifiedRule[18,27] block[19,27]
    prelude: Ident[18,19] value="i"
    declarations: Declaration[20,26] name="left" name[20,24] value[25,26]
      value: Number[25,26] value=0 integer value[25,26]
  rules[2]: AtRule[27,45] name="media" name[28,33] block[35,45]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: Ident[34,35] value="x"
    rules: QualifiedRule[36,44] block[37,44]
      prelude: Ident[36,37] value="b"
      declarations: Declaration[38,43] name="top" name[38,41] value[42,43]
        value: Number[42,43] value=0 integer value[42,43]
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    top: 0;
  }
}
i {
  left: 0;
}
@media x {
  b {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a{top:0}}i{left:0}@media x{b{top:0}}
```

## prints {"mode":"copy"}: code

```
@media x{a{top:0}}i{left:0}@media x{b{top:0}}
```
