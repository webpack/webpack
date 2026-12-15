## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] delim[22,23] whitespace[23,24] colon[24,25] ident[25,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[20,40]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,19] value="-webkit-scrollbar"
    prelude[3]: Whitespace[19,20] value=" "
    rules: QualifiedRule[22,38] block[36,38]
      prelude[0]: Delim[22,23] value="&"
      prelude[1]: Whitespace[23,24] value=" "
      prelude[2]: Colon[24,25] value=":"
      prelude[3]: Ident[25,35] value="horizontal"
      prelude[4]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar {
  & :horizontal {
  }
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar { & :horizontal {} }
```
