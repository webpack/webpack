## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,20] colon[20,21] ident[21,33] semicolon[33,34] ident[34,49] colon[49,50] ident[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,33] name="grid-column-start" name[3,20] value[21,33]
      value: Ident[21,33] value="x!important"
    declarations[1]: Declaration[34,51] name="grid-column-end" name[34,49] value[50,51]
      value: Ident[50,51] value="y"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-column-start: x\!important;
  grid-column-end: y;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-column:x\!important/y}
```

## prints {"mode":"copy"}: code

```
.a{grid-column-start:x\!important;grid-column-end:y}
```
