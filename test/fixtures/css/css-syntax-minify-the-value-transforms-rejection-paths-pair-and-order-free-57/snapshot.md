## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] ident[27,45] colon[45,46] dimension[46,49|46,47|47,49]integer right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[1,50]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="padding-inline-start" name[2,22] value[23,26]
      value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
    declarations[1]: Declaration[27,49] name="padding-inline-end" name[27,45] value[46,49]
      value: Dimension[46,49] name="px" value=1 integer name[47,49] value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline-start: 1px;
  padding-inline-end: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline:1px}
```

## prints {"mode":"copy"}: code

```
a{padding-inline-start:1px;padding-inline-end:1px}
```
