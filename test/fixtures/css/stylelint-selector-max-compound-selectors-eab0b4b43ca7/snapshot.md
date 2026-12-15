## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] colon[9,10] colon[10,11] ident[11,17] whitespace[17,18] delim[18,19] whitespace[19,20] delim[20,21] ident[21,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[5,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,27] block[25,27]
      prelude[0]: Delim[7,8] value="&"
      prelude[1]: Whitespace[8,9] value=" "
      prelude[2]: Colon[9,10] value=":"
      prelude[3]: Colon[10,11] value=":"
      prelude[4]: Ident[11,17] value="v-deep"
      prelude[5]: Whitespace[17,18] value=" "
      prelude[6]: Delim[18,19] value=">"
      prelude[7]: Whitespace[19,20] value=" "
      prelude[8]: Delim[20,21] value="."
      prelude[9]: Ident[21,24] value="bar"
      prelude[10]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  & ::v-deep > .bar {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { & ::v-deep > .bar {} }
```
