## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] delim[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] delim[26,27] colon[27,28] ident[28,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[20,45]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,19] value="-webkit-scrollbar"
    prelude[3]: Whitespace[19,20] value=" "
    rules: QualifiedRule[22,43] block[24,43]
      prelude[0]: Delim[22,23] value="&"
      prelude[1]: Whitespace[23,24] value=" "
      rules: QualifiedRule[26,41] block[39,41]
        prelude[0]: Delim[26,27] value="&"
        prelude[1]: Colon[27,28] value=":"
        prelude[2]: Ident[28,38] value="horizontal"
        prelude[3]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar {
  & {
    &:horizontal {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar { & { &:horizontal {} } }
```
