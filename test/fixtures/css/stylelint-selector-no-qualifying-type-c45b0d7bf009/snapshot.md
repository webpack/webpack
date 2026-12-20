## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-square-bracket[4,5] ident[5,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[16,19]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: SimpleBlock[4,15] value="["
      value: Ident[5,14] value="attribute"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
div [attribute] {
}

```

## prints {"mode":"copy"}: code

```
div [attribute] { }
```
