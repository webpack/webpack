## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] left-square-bracket[45,46] ident[46,47] right-square-bracket[47,48] dimension[48,51|48,49|49,51]integer semicolon[51,52] ident[52,73] colon[73,74] dimension[74,77|74,75|75,77]integer right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,51] name="grid-template-rows" name[26,44] value[45,51]
      value[0]: SimpleBlock[45,48] value="["
        value: Ident[46,47] value="x"
      value[1]: Dimension[48,51] name="fr" value=1 integer name[49,51] value[48,49]
    declarations[2]: Declaration[52,77] name="grid-template-columns" name[52,73] value[74,77]
      value: Dimension[74,77] name="fr" value=1 integer name[75,77] value[74,75]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: [x]1fr;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a";grid-template-rows:[x]1fr;grid-template-columns:1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:[x]1fr;grid-template-columns:1fr}
```
