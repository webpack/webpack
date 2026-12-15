## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] ident[21,28] semicolon[28,29] ident[29,45] colon[45,46] dimension[46,49|46,47|47,49]integer right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="margin-block-start" name[2,20] value[21,28]
      value: Ident[21,28] value="inherit"
    declarations[1]: Declaration[29,49] name="margin-block-end" name[29,45] value[46,49]
      value: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-block-start: inherit;
  margin-block-end: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-block-start:inherit;margin-block-end:1px}
```

## prints {"mode":"copy"}: code

```
a{margin-block-start:inherit;margin-block-end:1px}
```
