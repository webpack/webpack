## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] delim[22,23] colon[23,24] ident[24,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[20,39]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,19] value="-webkit-scrollbar"
    prelude[3]: Whitespace[19,20] value=" "
    rules: QualifiedRule[22,37] block[35,37]
      prelude[0]: Delim[22,23] value="&"
      prelude[1]: Colon[23,24] value=":"
      prelude[2]: Ident[24,34] value="horizontal"
      prelude[3]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar {
  &:horizontal {
  }
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar { &:horizontal {} }
```
