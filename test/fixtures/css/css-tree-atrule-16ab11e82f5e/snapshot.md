## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-parenthesis[11,12] ident[12,27] colon[27,28] whitespace[28,29] dimension[29,34|29,32|32,34]integer right-parenthesis[34,35] whitespace[35,36] left-curly-bracket[36,37] whitespace[37,38] ident[38,46] whitespace[46,47] left-curly-bracket[47,48] right-curly-bracket[48,49] whitespace[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="container" name[1,10] block[36,51]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: SimpleBlock[11,35] value="("
      value[0]: Ident[12,27] value="min-inline-size"
      value[1]: Colon[27,28] value=":"
      value[2]: Whitespace[28,29] value=" "
      value[3]: Dimension[29,34] name="px" value=150 integer name[32,34] value[29,32]
    prelude[2]: Whitespace[35,36] value=" "
    rules: QualifiedRule[38,49] block[47,49]
      prelude[0]: Ident[38,46] value="selector"
      prelude[1]: Whitespace[46,47] value=" "
```

## prints {"mode":"beautify"}: code

```
@container (min-inline-size: 150px) {
  selector {
  }
}

```

## prints {"mode":"copy"}: code

```
@container (min-inline-size: 150px) { selector {} }
```
