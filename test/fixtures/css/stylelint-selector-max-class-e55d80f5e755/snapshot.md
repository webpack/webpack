## tokenizes: tokens

```
delim[0,1] ident[1,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] colon[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] delim[16,17] ident[17,19] delim[19,20] ident[20,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[4,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="ab"
    prelude[2]: Whitespace[3,4] value=" "
    rules: QualifiedRule[6,25] block[23,25]
      prelude[0]: Delim[6,7] value="&"
      prelude[1]: Colon[7,8] value=":"
      prelude[2]: Ident[8,13] value="hover"
      prelude[3]: Whitespace[13,14] value=" "
      prelude[4]: Delim[14,15] value=">"
      prelude[5]: Whitespace[15,16] value=" "
      prelude[6]: Delim[16,17] value="."
      prelude[7]: Ident[17,19] value="ef"
      prelude[8]: Delim[19,20] value="."
      prelude[9]: Ident[20,22] value="gh"
      prelude[10]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.ab {
  &:hover > .ef.gh {
  }
}

```

## prints {"mode":"copy"}: code

```
.ab { &:hover > .ef.gh {} }
```
