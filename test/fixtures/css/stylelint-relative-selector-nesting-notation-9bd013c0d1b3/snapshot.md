## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] whitespace[16,17] ident[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,23] name="media" name[5,10] block[15,23]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,14] value="all"
      prelude[2]: Whitespace[14,15] value=" "
      rules: QualifiedRule[17,21] block[19,21]
        prelude[0]: Ident[17,18] value="a"
        prelude[1]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  @media all {
    a {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
a { @media all { a {} } }
```
