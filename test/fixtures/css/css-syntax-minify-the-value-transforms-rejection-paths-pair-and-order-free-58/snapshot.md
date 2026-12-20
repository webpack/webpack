## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] dimension[10,13|10,11|11,13]integer semicolon[13,14] ident[14,24] colon[24,25] dimension[25,28|25,26|26,28]integer right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,13] name="row-gap" name[2,9] value[10,13]
      value: Dimension[10,13] name="px" value=1 integer name[11,13] value[10,11]
    declarations[1]: Declaration[14,28] name="column-gap" name[14,24] value[25,28]
      value: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  row-gap: 1px;
  column-gap: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{gap:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{row-gap:1px;column-gap:2px}
```
