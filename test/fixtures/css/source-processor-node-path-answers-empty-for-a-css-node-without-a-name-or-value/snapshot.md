## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,3] right-square-bracket[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,4] value="["
      value: Ident[2,3] value="b"
```

## prints {"mode":"beautify"}: code

```
a[b] {
}

```

## prints {"mode":"copy"}: code

```
a[b]{}
```
