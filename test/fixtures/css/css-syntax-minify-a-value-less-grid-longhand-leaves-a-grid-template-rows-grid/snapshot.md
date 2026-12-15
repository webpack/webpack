## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,20] colon[20,21] semicolon[21,22] ident[22,43] colon[43,44] dimension[44,47|44,45|45,47]integer semicolon[47,48] ident[48,67] colon[67,68] ident[68,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules: QualifiedRule[0,73] block[1,73]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="grid-template-rows" name[2,20]
    declarations[1]: Declaration[22,47] name="grid-template-columns" name[22,43] value[44,47]
      value: Dimension[44,47] name="px" value=1 integer name[45,47] value[44,45]
    declarations[2]: Declaration[48,72] name="grid-template-areas" name[48,67] value[68,72]
      value: Ident[68,72] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-rows: ;
  grid-template-columns: 1px;
  grid-template-areas: none;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:1px;grid-template-areas:none}
```

## prints {"mode":"copy"}: code

```
a{grid-template-rows:;grid-template-columns:1px;grid-template-areas:none}
```
