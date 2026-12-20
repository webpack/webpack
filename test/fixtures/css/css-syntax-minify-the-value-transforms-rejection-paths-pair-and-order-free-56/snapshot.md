## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] ident[25,41] colon[41,42] dimension[42,45|42,43|43,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="margin-block-start" name[2,20] value[21,24]
      value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
    declarations[1]: Declaration[25,45] name="margin-block-end" name[25,41] value[42,45]
      value: Dimension[42,45] name="px" value=2 integer name[43,45] value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-block-start: 1px;
  margin-block-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{margin-block:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{margin-block-start:1px;margin-block-end:2px}
```
