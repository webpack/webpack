## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,7] right-square-bracket[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[9,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,8] value="["
      value: Ident[2,7] value="title"
    prelude[2]: Whitespace[8,9] value=" "
```

## prints {"mode":"beautify"}: code

```
a[title] {
}

```

## prints {"mode":"copy"}: code

```
a[title] { }
```
