## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] ident[11,12] semicolon[12,13] ident[13,24] colon[24,25] ident[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,12] name="grid-row" name[2,10] value[11,12]
      value: Ident[11,12] value="a"
    declarations[1]: Declaration[13,26] name="grid-column" name[13,24] value[25,26]
      value: Ident[25,26] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: a;
  grid-column: a;
}

```

## prints {"mode":"minify"}: code

```
a{grid-area:a}
```

## prints {"mode":"copy"}: code

```
a{grid-row:a;grid-column:a}
```
