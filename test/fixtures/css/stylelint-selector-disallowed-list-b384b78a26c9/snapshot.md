## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] right-square-bracket[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,7] value="["
      value: Ident[2,6] value="href"
    prelude[2]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
a[href] {
}

```

## prints {"mode":"copy"}: code

```
a[href] {}
```
