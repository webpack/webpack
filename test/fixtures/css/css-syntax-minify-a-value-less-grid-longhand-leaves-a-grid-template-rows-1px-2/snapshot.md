## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] ident[25,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,70] colon[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules: QualifiedRule[0,72] block[1,72]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="grid-template-rows" name[2,20] value[21,24]
      value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
    declarations[1]: Declaration[25,50] name="grid-template-columns" name[25,46] value[47,50]
      value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
    declarations[2]: Declaration[51,71] name="grid-template-areas" name[51,70]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 1px;
  grid-template-columns: 2px;
  grid-template-areas: ;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:1px;grid-template-columns:2px}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:1px;grid-template-columns:2px;grid-template-areas:}
```
