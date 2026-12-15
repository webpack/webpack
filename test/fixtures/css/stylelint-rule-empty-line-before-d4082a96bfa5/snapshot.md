## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] at-keyword[5,11|6,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] whitespace[22,24] right-curly-bracket[24,25] whitespace[25,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,34] ident[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: AtRule[5,25] name="media" name[6,11] block[12,25]
      prelude: Whitespace[11,12] value=" "
      rules: QualifiedRule[18,22] block[20,22]
        prelude[0]: Ident[18,19] value="b"
        prelude[1]: Whitespace[19,20] value=" "
    rules[1]: QualifiedRule[28,32] block[30,32]
      prelude[0]: Ident[28,29] value="c"
      prelude[1]: Whitespace[29,30] value=" "
    rules[2]: QualifiedRule[34,38] block[36,38]
      prelude[0]: Ident[34,35] value="d"
      prelude[1]: Whitespace[35,36] value=" "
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
