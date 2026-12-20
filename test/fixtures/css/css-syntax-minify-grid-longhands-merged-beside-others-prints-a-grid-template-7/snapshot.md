## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] ident[16,20] delim[20,21] ident[21,25] semicolon[25,26] ident[26,44] colon[44,45] dimension[45,48|45,46|46,48]integer right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[1,49]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template" name[2,15] value[16,25]
      value[0]: Ident[16,20] value="auto"
      value[1]: Delim[20,21] value="/"
      value[2]: Ident[21,25] value="auto"
    declarations[1]: Declaration[26,48] name="grid-template-rows" name[26,44] value[45,48]
      value: Dimension[45,48] name="px" value=1 integer name[46,48] value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template: auto/auto;
  grid-template-rows: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template:auto/auto;grid-template-rows:1px}
```

## prints {"mode":"copy"}: code

```
a{grid-template:auto/auto;grid-template-rows:1px}
```
