## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,23] whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] ident[35,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: AtRule[0,48] name="container" name[1,10] block[33,48]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,32] value="("
      value[0]: Ident[12,23] value="inline-size"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Delim[24,25] value="<"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Dimension[26,31] name="px" value=150 integer name[29,31] value[26,29]
    prelude[2]: Whitespace[32,33] value=" "
    rules: QualifiedRule[35,46] block[44,46]
      prelude[0]: Ident[35,43] value="selector"
      prelude[1]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@container (inline-size < 150px) {
  selector {
  }
}

```

## prints {"mode":"copy"}: code

```
@container (inline-size < 150px) { selector {} }
```
