## tokenizes: tokens

```
ident[0,3] left-square-bracket[3,4] ident[4,13] right-square-bracket[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: SimpleBlock[3,14] value="["
      value: Ident[4,13] value="something"
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
div[something] {
}

```

## prints {"mode":"copy"}: code

```
div[something] {}
```
