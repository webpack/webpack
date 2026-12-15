## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] delim[26,27] colon[27,28] ident[28,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] number[36,37]integer right-curly-bracket[37,38] ident[38,56] colon[56,57] dimension[57,60|57,58|58,60]integer semicolon[60,61] ident[61,82] colon[82,83] dimension[83,86|83,84|84,86]integer right-curly-bracket[86,87] end=87
```

## parses: tree

```
Stylesheet[0,87]
  rules: QualifiedRule[0,87] block[1,87]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[38,60] name="grid-template-rows" name[38,56] value[57,60]
      value: Dimension[57,60] name="fr" value=1 integer name[58,60] value[57,58]
    declarations[2]: Declaration[61,86] name="grid-template-columns" name[61,82] value[83,86]
      value: Dimension[83,86] name="fr" value=1 integer name[84,86] value[83,84]
    rules: QualifiedRule[26,38] block[33,38]
      prelude[0]: Delim[26,27] value="&"
      prelude[1]: Colon[27,28] value=":"
      prelude[2]: Ident[28,33] value="hover"
      declarations: Declaration[34,37] name="x" name[34,35] value[36,37]
        value: Number[36,37] value=1 integer value[36,37]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  &:hover {
    x: 1;
  }
  grid-template-rows: 1fr;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a";&:hover{x:1}grid-template-rows:1fr;grid-template-columns:1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";&:hover{x:1}grid-template-rows:1fr;grid-template-columns:1fr}
```
