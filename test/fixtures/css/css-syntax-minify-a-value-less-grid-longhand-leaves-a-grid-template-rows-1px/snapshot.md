## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] ident[25,46] colon[46,47] semicolon[47,48] ident[48,67] colon[67,68] ident[68,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[1,73]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="grid-template-rows" name[2,20] value[21,24]
      value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
    declarations[1]: Declaration[25,47] name="grid-template-columns" name[25,46]
    declarations[2]: Declaration[48,72] name="grid-template-areas" name[48,67] value[68,72]
      value: Ident[68,72] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 1px;
  grid-template-columns: ;
  grid-template-areas: none;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:1px;grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:1px;grid-template-columns:;grid-template-areas:none}
```
