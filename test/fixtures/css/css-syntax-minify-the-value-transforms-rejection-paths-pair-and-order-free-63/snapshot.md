## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,16] colon[16,17] ident[17,24] semicolon[24,25] ident[25,42] colon[42,43] number[43,44]integer semicolon[44,45] ident[45,57] colon[57,58] number[58,59]integer semicolon[59,60] ident[60,75] colon[75,76] number[76,77]integer right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="grid-row-start" name[2,16] value[17,24]
      value: Ident[17,24] value="inherit"
    declarations[1]: Declaration[25,44] name="grid-column-start" name[25,42] value[43,44]
      value: Number[43,44] value=2 integer value[43,44]
    declarations[2]: Declaration[45,59] name="grid-row-end" name[45,57] value[58,59]
      value: Number[58,59] value=3 integer value[58,59]
    declarations[3]: Declaration[60,77] name="grid-column-end" name[60,75] value[76,77]
      value: Number[76,77] value=4 integer value[76,77]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row-start: inherit;
  grid-column-start: 2;
  grid-row-end: 3;
  grid-column-end: 4;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row-start:inherit;grid-column:2/4;grid-row-end:3}
```

## prints {"mode":"copy"}: code

```
a{grid-row-start:inherit;grid-column-start:2;grid-row-end:3;grid-column-end:4}
```
