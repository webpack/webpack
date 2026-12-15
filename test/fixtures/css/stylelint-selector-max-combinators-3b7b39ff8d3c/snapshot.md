## tokenizes: tokens

```
ident[0,3] comma[3,4] whitespace[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] delim[11,12] whitespace[12,13] delim[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] delim[19,20] whitespace[20,21] ident[21,25] whitespace[25,26] delim[26,27] whitespace[27,28] ident[28,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[9,36]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,8] value="bar"
    prelude[4]: Whitespace[8,9] value=" "
    rules: QualifiedRule[11,34] block[32,34]
      prelude[0]: Delim[11,12] value="&"
      prelude[1]: Whitespace[12,13] value=" "
      prelude[2]: Delim[13,14] value=">"
      prelude[3]: Whitespace[14,15] value=" "
      prelude[4]: Ident[15,18] value="baz"
      prelude[5]: Whitespace[18,19] value=" "
      prelude[6]: Delim[19,20] value="~"
      prelude[7]: Whitespace[20,21] value=" "
      prelude[8]: Ident[21,25] value="quux"
      prelude[9]: Whitespace[25,26] value=" "
      prelude[10]: Delim[26,27] value="+"
      prelude[11]: Whitespace[27,28] value=" "
      prelude[12]: Ident[28,31] value="bat"
      prelude[13]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
foo,
bar {
  & > baz ~ quux + bat {
  }
}

```

## prints {"mode":"copy"}: code

```
foo, bar { & > baz ~ quux + bat {} }
```
