## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] delim[29,30] colon[30,31] ident[31,41] colon[41,42] ident[42,51] whitespace[51,52] left-curly-bracket[52,53] right-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[27,56]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,26] value="-webkit-scrollbar-button"
    prelude[3]: Whitespace[26,27] value=" "
    rules: QualifiedRule[29,54] block[52,54]
      prelude[0]: Delim[29,30] value="&"
      prelude[1]: Colon[30,31] value=":"
      prelude[2]: Ident[31,41] value="horizontal"
      prelude[3]: Colon[41,42] value=":"
      prelude[4]: Ident[42,51] value="decrement"
      prelude[5]: Whitespace[51,52] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar-button {
  &:horizontal:decrement {
  }
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar-button { &:horizontal:decrement {} }
```
