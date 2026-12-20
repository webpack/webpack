## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] ident[45,49] semicolon[49,50] ident[50,71] colon[71,72] dimension[72,75|72,73|73,75]integer right-curly-bracket[75,76] end=76
```

## parses: tree

```
Stylesheet[0,76]
  rules: QualifiedRule[0,76] block[1,76]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,49] name="grid-template-rows" name[26,44] value[45,49]
      value: Ident[45,49] value="none"
    declarations[2]: Declaration[50,75] name="grid-template-columns" name[50,71] value[72,75]
      value: Dimension[72,75] name="fr" value=1 integer name[73,75] value[72,73]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: none;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a";grid-template-rows:none;grid-template-columns:1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:none;grid-template-columns:1fr}
```
