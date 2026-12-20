## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] left-square-bracket[9,10] ident[10,19] right-square-bracket[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[6,25]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,5] value="a"
    prelude[3]: Whitespace[5,6] value=" "
    rules: QualifiedRule[8,23] block[21,23]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: SimpleBlock[9,20] value="["
        value: Ident[10,19] value="attribute"
      prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
div a {
  &[attribute] {
  }
}

```

## prints {"mode":"copy"}: code

```
div a { &[attribute] {} }
```
