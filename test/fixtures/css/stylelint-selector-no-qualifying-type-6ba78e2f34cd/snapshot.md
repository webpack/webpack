## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] delim[4,5] left-square-bracket[5,6] ident[6,15] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,19] block[17,19]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: SimpleBlock[5,16] value="["
        value: Ident[6,15] value="attribute"
      prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  &[attribute] {
  }
}

```

## prints {"mode":"copy"}: code

```
a { &[attribute] {} }
```
