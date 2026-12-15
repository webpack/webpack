## tokenizes: tokens

```
ident[0,3] comma[3,4] whitespace[4,5] left-square-bracket[5,6] ident[6,15] right-square-bracket[15,16] whitespace[16,17] left-curly-bracket[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[17,20]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: SimpleBlock[5,16] value="["
      value: Ident[6,15] value="attribute"
    prelude[4]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
div,
[attribute] {
}

```

## prints {"mode":"copy"}: code

```
div, [attribute] { }
```
