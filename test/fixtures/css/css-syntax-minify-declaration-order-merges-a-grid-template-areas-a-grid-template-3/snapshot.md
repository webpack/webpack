## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,57] colon[57,58] dimension[58,61|58,59|59,61]integer semicolon[61,62] ident[62,83] colon[83,84] dimension[84,87|84,85|85,87]integer right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: QualifiedRule[0,88] block[1,88]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,48] name="grid-template-rows" name[26,44] value[45,48]
      value: Dimension[45,48] name="fr" value=1 integer name[46,48] value[45,46]
    declarations[2]: Declaration[49,61] name="grid-gap" name[49,57] value[58,61]
      value: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
    declarations[3]: Declaration[62,87] name="grid-template-columns" name[62,83] value[84,87]
      value: Dimension[84,87] name="fr" value=1 integer name[85,87] value[84,85]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: 1fr;
  grid-gap: 1px;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a"1fr/1fr;grid-gap:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{grid-template:"a"1fr/1fr;grid-gap:1px}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid-gap:1px;grid-template-columns:1fr}
```
