## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] semicolon[26,27] ident[27,45] colon[45,46] dimension[46,49|46,47|47,49]integer semicolon[49,50] ident[50,71] colon[71,72] function[72,79|72,78] number[79,80]integer comma[80,81] dimension[81,84|81,82|82,84]integer right-parenthesis[84,85] right-curly-bracket[85,86] end=86
```

## parses: tree

```
Stylesheet[0,86]
  rules: QualifiedRule[0,86] block[1,86]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="grid-template-areas" name[2,21] value[22,26]
      value: Ident[22,26] value="none"
    declarations[1]: Declaration[27,49] name="grid-template-rows" name[27,45] value[46,49]
      value: Dimension[46,49] name="fr" value=1 integer name[47,49] value[46,47]
    declarations[2]: Declaration[50,85] name="grid-template-columns" name[50,71] value[72,85]
      value: Function[72,85] name="repeat" name[72,78]
        value[0]: Number[79,80] value=3 integer value[79,80]
        value[1]: Comma[80,81] value=","
        value[2]: Dimension[81,84] name="fr" value=1 integer name[82,84] value[81,82]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: none;
  grid-template-rows: 1fr;
  grid-template-columns: repeat(3, 1fr);
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:1fr/repeat(3,1fr)}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:none;grid-template-rows:1fr;grid-template-columns:repeat(3,1fr)}
```
