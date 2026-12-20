## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,10] colon[10,11] number[11,12]integer delim[12,13] ident[13,22] semicolon[22,23] ident[23,31] colon[31,32] number[32,33]integer semicolon[33,34] ident[34,45] colon[45,46] number[46,47]integer right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="grid-row" important name[2,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
    declarations[1]: Declaration[23,33] name="grid-row" name[23,31] value[32,33]
      value: Number[32,33] value=2 integer value[32,33]
    declarations[2]: Declaration[34,47] name="grid-column" name[34,45] value[46,47]
      value: Number[46,47] value=1 integer value[46,47]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-row: 1 !important;
  grid-row: 2;
  grid-column: 1;
}

```

## prints {"mode":"minify"}: code

```
a{grid-row:1!important;grid-row:2;grid-column:1}
```

## prints {"mode":"copy"}: code

```
a{grid-row:1!important;grid-row:2;grid-column:1}
```
