## tokenizes: tokens

```
ident[0,3] whitespace[3,4] delim[4,5] whitespace[5,6] left-square-bracket[6,7] ident[7,16] right-square-bracket[16,17] whitespace[17,18] left-curly-bracket[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[18,21]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Delim[4,5] value="~"
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: SimpleBlock[6,17] value="["
      value: Ident[7,16] value="attribute"
    prelude[5]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
div ~ [attribute] {
}

```

## prints {"mode":"copy"}: code

```
div ~ [attribute] { }
```
