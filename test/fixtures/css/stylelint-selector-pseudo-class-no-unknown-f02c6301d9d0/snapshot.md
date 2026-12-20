## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] at-keyword[22,28|23,28] whitespace[28,29] ident[29,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] delim[35,36] colon[36,37] ident[37,47] whitespace[47,48] left-curly-bracket[48,49] right-curly-bracket[49,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[20,54]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,19] value="-webkit-scrollbar"
    prelude[3]: Whitespace[19,20] value=" "
    rules: AtRule[22,52] name="media" name[23,28] block[33,52]
      prelude[0]: Whitespace[28,29] value=" "
      prelude[1]: Ident[29,32] value="all"
      prelude[2]: Whitespace[32,33] value=" "
      rules: QualifiedRule[35,50] block[48,50]
        prelude[0]: Delim[35,36] value="&"
        prelude[1]: Colon[36,37] value=":"
        prelude[2]: Ident[37,47] value="horizontal"
        prelude[3]: Whitespace[47,48] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar {
  @media all {
    &:horizontal {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar { @media all { &:horizontal {} } }
```
