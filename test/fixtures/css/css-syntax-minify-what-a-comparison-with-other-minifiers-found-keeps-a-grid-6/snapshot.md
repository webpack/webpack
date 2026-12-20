## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer delim[48,49] ident[49,58] semicolon[58,59] ident[59,77] colon[77,78] dimension[78,81|78,79|79,81]integer semicolon[81,82] ident[82,103] colon[103,104] dimension[104,107|104,105|105,107]integer right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules: QualifiedRule[0,108] block[1,108]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,58] name="grid-template-rows" important name[26,44] value[45,48]
      value: Dimension[45,48] name="fr" value=1 integer name[46,48] value[45,46]
    declarations[2]: Declaration[59,81] name="grid-template-rows" name[59,77] value[78,81]
      value: Dimension[78,81] name="fr" value=2 integer name[79,81] value[78,79]
    declarations[3]: Declaration[82,107] name="grid-template-columns" name[82,103] value[104,107]
      value: Dimension[104,107] name="fr" value=1 integer name[105,107] value[104,105]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: 1fr !important;
  grid-template-rows: 2fr;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr!important;grid-template-rows:2fr;grid-template-columns:1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr!important;grid-template-rows:2fr;grid-template-columns:1fr}
```
