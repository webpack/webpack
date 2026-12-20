## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] delim[29,30] colon[30,31] ident[31,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] delim[44,45] colon[45,46] ident[46,55] whitespace[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] whitespace[58,59] right-curly-bracket[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[27,62]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,26] value="-webkit-scrollbar-button"
    prelude[3]: Whitespace[26,27] value=" "
    rules: QualifiedRule[29,60] block[42,60]
      prelude[0]: Delim[29,30] value="&"
      prelude[1]: Colon[30,31] value=":"
      prelude[2]: Ident[31,41] value="horizontal"
      prelude[3]: Whitespace[41,42] value=" "
      rules: QualifiedRule[44,58] block[56,58]
        prelude[0]: Delim[44,45] value="&"
        prelude[1]: Colon[45,46] value=":"
        prelude[2]: Ident[46,55] value="decrement"
        prelude[3]: Whitespace[55,56] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar-button {
  &:horizontal {
    &:decrement {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar-button { &:horizontal { &:decrement {} } }
```
