## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,27|23,26] whitespace[27,28] string[28,33|29,32] semicolon[33,34] ident[34,52] colon[52,53] ident[53,57] whitespace[57,58] dimension[58,61|58,59|59,61]integer semicolon[61,62] ident[62,83] colon[83,84] dimension[84,87|84,85|85,87]integer whitespace[87,88] dimension[88,91|88,89|89,91]integer right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: QualifiedRule[0,92] block[1,92]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,33] name="grid-template-areas" name[2,21] value[22,33]
      value[0]: String[22,27] value="a b" value[23,26]
      value[1]: Whitespace[27,28] value=" "
      value[2]: String[28,33] value="c d" value[29,32]
    declarations[1]: Declaration[34,61] name="grid-template-rows" name[34,52] value[53,61]
      value[0]: Ident[53,57] value="auto"
      value[1]: Whitespace[57,58] value=" "
      value[2]: Dimension[58,61] name="fr" value=1 integer name[59,61] value[58,59]
    declarations[2]: Declaration[62,91] name="grid-template-columns" name[62,83] value[84,91]
      value[0]: Dimension[84,87] name="fr" value=1 integer name[85,87] value[84,85]
      value[1]: Whitespace[87,88] value=" "
      value[2]: Dimension[88,91] name="fr" value=2 integer name[89,91] value[88,89]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a b" "c d";
  grid-template-rows: auto 1fr;
  grid-template-columns: 1fr 2fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a b""c d"1fr/1fr 2fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a b" "c d";grid-template-rows:auto 1fr;grid-template-columns:1fr 2fr}
```
