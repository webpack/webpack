## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] dimension[21,24|21,22|22,24]integer semicolon[24,25] ident[25,46] colon[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] ident[51,70] colon[70,71] ident[71,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: QualifiedRule[0,75] block[1,75]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,24] name="grid-template-rows" name[2,20] value[21,24]
      value: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
    declarations[1]: Declaration[25,50] name="grid-template-columns" name[25,46] value[47,50]
      value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
    declarations[2]: Declaration[51,74] name="grid-template-areas" name[51,70] value[71,74]
      value: Ident[71,74] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: 1px;
  grid-template-columns: 2px;
  grid-template-areas: foo;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-rows:1px;grid-template-columns:2px;grid-template-areas:foo}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:1px;grid-template-columns:2px;grid-template-areas:foo}
```
