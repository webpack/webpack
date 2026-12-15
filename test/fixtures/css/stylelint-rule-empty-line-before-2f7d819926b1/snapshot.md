## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] at-keyword[5,11|6,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,24] right-curly-bracket[24,25] whitespace[25,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,33] ident[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: AtRule[5,25] name="media" name[6,11] block[12,25]
      prelude: Whitespace[11,12] value=" "
      rules: QualifiedRule[18,22] block[20,22]
        prelude[0]: Ident[18,19] value="b"
        prelude[1]: Whitespace[19,20] value=" "
    rules[1]: QualifiedRule[27,31] block[29,31]
      prelude[0]: Ident[27,28] value="c"
      prelude[1]: Whitespace[28,29] value=" "
    rules[2]: QualifiedRule[33,37] block[35,37]
      prelude[0]: Ident[33,34] value="d"
      prelude[1]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @media {
    b {
    }
  }
  c {
  }
  d {
  }
}

```

## prints {"mode":"copy"}: code

```
a {
 @media {

   b {}
 }
 c {}
 d {}
}
```
