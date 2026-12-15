## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,53] colon[53,54] ident[54,58] delim[58,59] ident[59,63] semicolon[63,64] ident[64,85] colon[85,86] dimension[86,89|86,87|87,89]integer right-curly-bracket[89,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[0,90] block[1,90]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,48] name="grid-template-rows" name[26,44] value[45,48]
      value: Dimension[45,48] name="fr" value=1 integer name[46,48] value[45,46]
    declarations[2]: Declaration[49,63] name="grid" name[49,53] value[54,63]
      value[0]: Ident[54,58] value="auto"
      value[1]: Delim[58,59] value="/"
      value[2]: Ident[59,63] value="auto"
    declarations[3]: Declaration[64,89] name="grid-template-columns" name[64,85] value[86,89]
      value: Dimension[86,89] name="fr" value=1 integer name[87,89] value[86,87]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: 1fr;
  grid: auto/auto;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid:auto/auto;grid-template-columns:1fr}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid:auto/auto;grid-template-columns:1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid:auto/auto;grid-template-columns:1fr}
```
