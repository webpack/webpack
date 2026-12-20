## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,20] whitespace[20,21] left-parenthesis[21,22] ident[22,33] whitespace[33,34] delim[34,35] whitespace[35,36] dimension[36,40|36,38|38,40]integer right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] ident[44,52] whitespace[52,53] left-curly-bracket[53,54] right-curly-bracket[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: AtRule[0,57] name="container" name[1,10] block[42,57]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,20] value="my-layout"
    prelude[2]: Whitespace[20,21] value=" "
    prelude[3]: SimpleBlock[21,41] value="("
      value[0]: Ident[22,33] value="inline-size"
      value[1]: Whitespace[33,34] value=" "
      value[2]: Delim[34,35] value=">"
      value[3]: Whitespace[35,36] value=" "
      value[4]: Dimension[36,40] name="em" value=45 integer name[38,40] value[36,38]
    prelude[4]: Whitespace[41,42] value=" "
    rules: QualifiedRule[44,55] block[53,55]
      prelude[0]: Ident[44,52] value="selector"
      prelude[1]: Whitespace[52,53] value=" "
```

## prints {"mode":"beautify"}: code

```
@container my-layout (inline-size > 45em) {
  selector {
  }
}

```

## prints {"mode":"copy"}: code

```
@container my-layout (inline-size > 45em) { selector {} }
```
