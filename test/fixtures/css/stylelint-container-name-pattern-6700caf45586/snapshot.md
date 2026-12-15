## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,18] whitespace[18,19] left-parenthesis[19,20] ident[20,25] whitespace[25,26] delim[26,27] whitespace[27,28] dimension[28,33|28,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="container" name[1,10] block[35,37]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,18] value="foo-bar"
    prelude[2]: Whitespace[18,19] value=" "
    prelude[3]: SimpleBlock[19,34] value="("
      value[0]: Ident[20,25] value="width"
      value[1]: Whitespace[25,26] value=" "
      value[2]: Delim[26,27] value=">"
      value[3]: Whitespace[27,28] value=" "
      value[4]: Dimension[28,33] name="px" value=400 integer name[31,33] value[28,31]
    prelude[4]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar (width > 400px) {
}

```

## prints {"mode":"copy"}: code

```
@container foo-bar (width > 400px) {}
```
