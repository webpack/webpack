## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] ident[7,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] delim[12,13] colon[13,14] ident[14,19] whitespace[19,20] delim[20,21] whitespace[21,22] delim[22,23] ident[23,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[4,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="cd"
    prelude[2]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,30] block[10,30]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,9] value="de"
      prelude[2]: Whitespace[9,10] value=" "
      rules: QualifiedRule[12,28] block[26,28]
        prelude[0]: Delim[12,13] value="&"
        prelude[1]: Colon[13,14] value=":"
        prelude[2]: Ident[14,19] value="hover"
        prelude[3]: Whitespace[19,20] value=" "
        prelude[4]: Delim[20,21] value=">"
        prelude[5]: Whitespace[21,22] value=" "
        prelude[6]: Delim[22,23] value="."
        prelude[7]: Ident[23,25] value="fg"
        prelude[8]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
.cd {
  .de {
    &:hover > .fg {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.cd { .de { &:hover > .fg {} } }
```
