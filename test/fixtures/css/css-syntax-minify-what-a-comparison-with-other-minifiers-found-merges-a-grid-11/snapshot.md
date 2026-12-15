## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] ident[22,26] semicolon[26,27] ident[27,45] colon[45,46] ident[46,50] semicolon[50,51] ident[51,72] colon[72,73] ident[73,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules: QualifiedRule[0,78] block[1,78]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="grid-template-areas" name[2,21] value[22,26]
      value: Ident[22,26] value="none"
    declarations[1]: Declaration[27,50] name="grid-template-rows" name[27,45] value[46,50]
      value: Ident[46,50] value="none"
    declarations[2]: Declaration[51,77] name="grid-template-columns" name[51,72] value[73,77]
      value: Ident[73,77] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: none;
  grid-template-rows: none;
  grid-template-columns: none;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:none}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:none;grid-template-rows:none;grid-template-columns:none}
```
