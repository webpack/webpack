## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] colon[9,10] colon[10,11] ident[11,17] whitespace[17,18] delim[18,19] whitespace[19,20] delim[20,21] ident[21,24] whitespace[24,25] delim[25,26] ident[26,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[5,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,32] block[30,32]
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
      prelude[11]: Delim[25,26] value="."
      prelude[12]: Ident[26,29] value="baz"
      prelude[13]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  & ::v-deep > .bar .baz {
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { & ::v-deep > .bar .baz {} }
```
