## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,11] right-square-bracket[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,12] value="["
      value: Ident[2,11] value="data-auto"
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a[data-auto] {
}

```

## prints {"mode":"copy"}: code

```
a[data-auto] {}
```
