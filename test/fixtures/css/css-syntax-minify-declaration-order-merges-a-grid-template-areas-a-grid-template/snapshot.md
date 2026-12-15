## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,63] colon[63,64] ident[64,67] semicolon[67,68] ident[68,89] colon[89,90] dimension[90,93|90,91|91,93]integer right-curly-bracket[93,94] end=94
```

## parses: tree

```
Stylesheet[0,94]
  rules: QualifiedRule[0,94] block[1,94]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,48] name="grid-template-rows" name[26,44] value[45,48]
      value: Dimension[45,48] name="fr" value=1 integer name[46,48] value[45,46]
    declarations[2]: Declaration[49,67] name="grid-auto-flow" name[49,63] value[64,67]
      value: Ident[64,67] value="row"
    declarations[3]: Declaration[68,93] name="grid-template-columns" name[68,89] value[90,93]
      value: Dimension[90,93] name="fr" value=1 integer name[91,93] value[90,91]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: 1fr;
  grid-auto-flow: row;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a"1fr/1fr;grid-auto-flow:row}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{grid-template:"a"1fr/1fr;grid-auto-flow:row}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid-auto-flow:row;grid-template-columns:1fr}
```
