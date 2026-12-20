## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,67] colon[67,68] dimension[68,71|68,69|69,71]integer semicolon[71,72] ident[72,93] colon[93,94] dimension[94,97|94,95|95,97]integer right-curly-bracket[97,98] end=98
```

## parses: tree

```
Stylesheet[0,98]
  rules: QualifiedRule[0,98] block[1,98]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,48] name="grid-template-rows" name[26,44] value[45,48]
      value: Dimension[45,48] name="fr" value=1 integer name[46,48] value[45,46]
    declarations[2]: Declaration[49,71] name="grid-template-rows" name[49,67] value[68,71]
      value: Dimension[68,71] name="fr" value=2 integer name[69,71] value[68,69]
    declarations[3]: Declaration[72,97] name="grid-template-columns" name[72,93] value[94,97]
      value: Dimension[94,97] name="fr" value=1 integer name[95,97] value[94,95]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: 1fr;
  grid-template-rows: 2fr;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a"2fr/1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid-template-rows:2fr;grid-template-columns:1fr}
```
