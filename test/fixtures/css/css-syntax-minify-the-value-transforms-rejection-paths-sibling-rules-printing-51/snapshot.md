## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] right-curly-bracket[15,16] at-keyword[16,22|17,22] whitespace[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,28] colon[28,29] ident[29,30] right-curly-bracket[30,31] right-curly-bracket[31,32] at-keyword[32,38|33,38] whitespace[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,42] left-curly-bracket[42,43] ident[43,44] colon[44,45] ident[45,46] right-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules[0]: AtRule[0,16] name="media" name[1,6] block[8,16]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,8] value="x"
    rules: QualifiedRule[9,15] block[10,15]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,14] name="t" name[11,12] value[13,14]
        value: Number[13,14] value=0 integer value[13,14]
  rules[1]: AtRule[16,32] name="media" name[17,22] block[24,32]
    prelude[0]: Whitespace[22,23] value=" "
    prelude[1]: Ident[23,24] value="x"
    rules: QualifiedRule[25,31] block[26,31]
      prelude: Ident[25,26] value="b"
      declarations: Declaration[27,30] name="c" name[27,28] value[29,30]
        value: Ident[29,30] value="d"
  rules[2]: AtRule[32,48] name="media" name[33,38] block[40,48]
    prelude[0]: Whitespace[38,39] value=" "
    prelude[1]: Ident[39,40] value="x"
    rules: QualifiedRule[41,47] block[42,47]
      prelude: Ident[41,42] value="i"
      declarations: Declaration[43,46] name="c" name[43,44] value[45,46]
        value: Ident[45,46] value="d"
```

## prints {"mode":"beautify"}: code

```
@media x {
  a {
    t: 0;
  }
}
@media x {
  b {
    c: d;
  }
}
@media x {
  i {
    c: d;
  }
}

```

## prints {"mode":"minify"}: code

```
@media x{a{t:0}b,i{c:d}}
```

## prints {"mode":"copy"}: code

```
@media x{a{t:0}}@media x{b{c:d}}@media x{i{c:d}}
```
