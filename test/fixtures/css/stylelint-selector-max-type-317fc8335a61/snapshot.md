## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] whitespace[5,6] left-square-bracket[6,7] ident[7,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value=">"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: SimpleBlock[6,17] value="["
      value: Ident[7,16] value="something"
    prelude[5]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
div > [something] {
}

```

## prints {"mode":"copy"}: code

```
div > [something] {}
```
