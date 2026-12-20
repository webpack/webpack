## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer semicolon[9,10] ident[10,20] colon[20,21] dimension[21,24|21,22|22,24]integer right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[1,25]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="gap" name[2,5] value[6,9]
      value: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
    declarations[1]: Declaration[10,24] name="column-gap" name[10,20] value[21,24]
      value: Dimension[21,24] name="px" value=2 integer name[22,24] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  gap: 1px;
  column-gap: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{gap:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{gap:1px;column-gap:2px}
```
