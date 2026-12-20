## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer semicolon[48,49] ident[49,70] colon[70,71] function[71,78|71,77] number[78,79]integer comma[79,80] dimension[80,83|80,81|81,83]integer right-parenthesis[83,84] right-curly-bracket[84,85] end=85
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
    declarations[2]: Declaration[49,84] name="grid-template-columns" name[49,70] value[71,84]
      value: Function[71,84] name="repeat" name[71,77]
        value[0]: Number[78,79] value=2 integer value[78,79]
        value[1]: Comma[79,80] value=","
        value[2]: Dimension[80,83] name="fr" value=1 integer name[81,83] value[80,81]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: 1fr;
  grid-template-columns: repeat(2, 1fr);
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid-template-columns:repeat(2,1fr)}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:1fr;grid-template-columns:repeat(2,1fr)}
```
