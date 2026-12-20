## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,29] semicolon[29,30] ident[30,48] colon[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] ident[53,74] colon[74,75] dimension[75,78|75,76|76,78]integer right-curly-bracket[78,79] end=79
```

## parses: tree

```
Stylesheet[0,79]
  rules: QualifiedRule[0,79] block[1,79]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,29] name="grid-template-areas" name[2,21] value[22,29]
      value: Ident[22,29] value="inherit"
    declarations[1]: Declaration[30,52] name="grid-template-rows" name[30,48] value[49,52]
      value: Dimension[49,52] name="fr" value=1 integer name[50,52] value[49,50]
    declarations[2]: Declaration[53,78] name="grid-template-columns" name[53,74] value[75,78]
      value: Dimension[75,78] name="fr" value=1 integer name[76,78] value[75,76]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: inherit;
  grid-template-rows: 1fr;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:inherit;grid-template-rows:1fr;grid-template-columns:1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:inherit;grid-template-rows:1fr;grid-template-columns:1fr}
```
