## tokenizes: tokens

```
ident[0,7] left-square-bracket[7,8] ident[8,14] right-square-bracket[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,7] value="unknown"
    prelude[1]: SimpleBlock[7,15] value="["
      value: Ident[8,14] value="target"
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
unknown[target] {
}

```

## prints {"mode":"copy"}: code

```
unknown[target] {}
```
