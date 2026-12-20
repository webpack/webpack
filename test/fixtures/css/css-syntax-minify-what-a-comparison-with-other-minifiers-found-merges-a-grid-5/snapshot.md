## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,54] colon[54,55] ident[55,58] semicolon[58,59] ident[59,80] colon[80,81] dimension[81,84|81,82|82,84]integer right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[0,85]
  rules: QualifiedRule[0,85] block[1,85]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,48] name="grid-template-rows" name[26,44] value[45,48]
      value: Dimension[45,48] name="fr" value=1 integer name[46,48] value[45,46]
    declarations[2]: Declaration[49,58] name="color" name[49,54] value[55,58]
      value: Ident[55,58] value="red"
    declarations[3]: Declaration[59,84] name="grid-template-columns" name[59,80] value[81,84]
      value: Dimension[81,84] name="fr" value=1 integer name[82,84] value[81,82]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: 1fr;
  color: red;
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;grid-template:"a"1fr/1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;color:red;grid-template-columns:1fr}
```
