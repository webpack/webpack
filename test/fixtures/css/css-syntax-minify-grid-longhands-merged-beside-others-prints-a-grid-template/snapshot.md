## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] left-square-bracket[21,22] ident[22,23] right-square-bracket[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer whitespace[28,29] left-square-bracket[29,30] ident[30,31] right-square-bracket[31,32] semicolon[32,33] ident[33,54] colon[54,55] dimension[55,58|55,56|56,58]integer semicolon[58,59] ident[59,78] colon[78,79] string[79,82|80,81] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[1,83]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,32] name="grid-template-rows" name[2,20] value[21,32]
      value[0]: SimpleBlock[21,24] value="["
        value: Ident[22,23] value="x"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
      value[3]: Whitespace[28,29] value=" "
      value[4]: SimpleBlock[29,32] value="["
        value: Ident[30,31] value="y"
    declarations[1]: Declaration[33,58] name="grid-template-columns" name[33,54] value[55,58]
      value: Dimension[55,58] name="px" value=3 integer name[56,58] value[55,56]
    declarations[2]: Declaration[59,82] name="grid-template-areas" name[59,78] value[79,82]
      value: String[79,82] value="a" value[80,81]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: [x] 1px [y];
  grid-template-columns: 3px;
  grid-template-areas: "a";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:[x]1px[y];grid-template-columns:3px;grid-template-areas:"a"}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:[x] 1px [y];grid-template-columns:3px;grid-template-areas:"a"}
```
