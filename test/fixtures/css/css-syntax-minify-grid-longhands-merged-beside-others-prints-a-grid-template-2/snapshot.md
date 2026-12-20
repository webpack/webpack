## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] dimension[21,24|21,22|22,24]integer whitespace[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] ident[29,50] colon[50,51] dimension[51,54|51,52|52,54]integer semicolon[54,55] ident[55,74] colon[74,75] string[75,78|76,77] whitespace[78,79] string[79,82|80,81] right-curly-bracket[82,83] end=83
```

## parses: tree

```
Stylesheet[0,83]
  rules: QualifiedRule[0,83] block[1,83]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="grid-template-rows" name[2,20] value[21,28]
      value[0]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
      value[1]: Whitespace[24,25] value=" "
      value[2]: Dimension[25,28] name="px" value=2 integer name[26,28] value[25,26]
    declarations[1]: Declaration[29,54] name="grid-template-columns" name[29,50] value[51,54]
      value: Dimension[51,54] name="px" value=3 integer name[52,54] value[51,52]
    declarations[2]: Declaration[55,82] name="grid-template-areas" name[55,74] value[75,82]
      value[0]: String[75,78] value="a" value[76,77]
      value[1]: Whitespace[78,79] value=" "
      value[2]: String[79,82] value="b" value[80,81]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 1px 2px;
  grid-template-columns: 3px;
  grid-template-areas: "a" "b";
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:"a"1px"b"2px/3px}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:1px 2px;grid-template-columns:3px;grid-template-areas:"a" "b"}
```
